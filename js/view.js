/*
 * Rudi Runs – view: WebGL post-processing (bloom, streaks, depth of field, grading, grain)
 * with automatic 2D fallback, plus layout() which sizes the game to the viewport.
 */
'use strict';
/* ---------- WebGL post-processing: bloom, anamorphic streaks, tilt-shift DOF, grading, grain ----------
   kept crisp (1.47.0): a fine bloom, light depth of field only towards the bottom edge and a
   gentle unsharp mask from the half-size blur elsewhere; the lights carry the glow */
let GLP = null,
  // the post-processing failed to build once (shaders, driver): the 2D picture stays
  glFail = false;
// glow tint of each zone, in the order of ZN (the smoke test checks there is one per zone)
const TINT = [
  [1, 0.35, 0.6],
  [0.35, 0.5, 1],
  [0.5, 0.6, 1],
  [1, 0.6, 0.25],
  [0.4, 0.55, 1],
  [0.35, 1, 0.8],
  [1, 0.3, 0.75],
  [1, 0.6, 0.3],
  [0.3, 0.9, 1],
  [1, 0.4, 0.55],
  [1, 0.65, 0.3],
  [0.4, 0.6, 1],
  [0.7, 1, 0.5],
  [0.35, 0.9, 0.6],
];
// light sources besides the lamps that light the scene around them in the composite: the burst
// where Rudi takes something, his aura while a power-up runs, glowing power-ups and treats,
// cars' headlights, red warning lights on towers; colour per kind
const NPL = 12,
  PLC = {
    treat: [1, 0.8, 0.45],
    ball: [1, 0.75, 0.4],
    socke: [1, 0.6, 0.6],
    herz: [1, 0.35, 0.4],
    mantel: [0.45, 0.7, 1],
    zoom: [1, 0.6, 0.25],
    mag: [0.85, 0.45, 1],
    dbl: [1, 0.85, 0.35],
    pfeife: [0.5, 1, 0.6],
    car: [1, 0.9, 0.7],
    bcn: [1, 0.22, 0.15],
    neon: [1, 0.35, 0.6],
    win: [1, 0.8, 0.5],
    spark: [0.55, 0.75, 1],
    gold: [1, 0.82, 0.45],
    beam: [0.8, 0.88, 1],
    bike: [1, 0.95, 0.8],
    taxi: [1, 0.85, 0.35],
  },
  // the running power-up whose colour Rudi's aura takes, the first one in this order
  AURA = [
    ['shield', 'mantel'],
    ['zoom', 'zoom'],
    ['mag', 'mag'],
    ['dbl', 'dbl'],
    ['slow', 'pfeife'],
  ];
function initGL() {
  let gl = null;
  try {
    const gc = document.createElement('canvas');
    gc.className = 'glc';
    // no WebGL where the browser only renders it in software (no GPU, or a blocked driver):
    // there every frame of the post-processing costs ~200 ms, the 2D picture stays smooth.
    // Browsers flag it unreliably, so the renderer's name decides too. ?gl=sw allows it anyway,
    // for screenshots on machines without a GPU
    const noSW = !/[?&]gl=sw\b/.test(location.search),
      opt = {
        alpha: false,
        antialias: false,
        premultipliedAlpha: false,
        preserveDrawingBuffer: false,
        failIfMajorPerformanceCaveat: noSW,
      };
    gl = gc.getContext('webgl', opt) || gc.getContext('experimental-webgl', opt);
    if (!gl) return null;
    if (noSW) {
      const ri = gl.getExtension('WEBGL_debug_renderer_info'),
        rn = gl.getParameter(ri ? ri.UNMASKED_RENDERER_WEBGL : gl.RENDERER) + '';
      if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(rn)) {
        const lc = gl.getExtension('WEBGL_lose_context');
        if (lc) lc.loseContext();
        return null;
      }
    }
    const VS =
      'attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const H_ = 'precision mediump float;varying vec2 uv;';
    // the wet street's reflection, as reflect() in draw.js draws it in 2D: device rows of 2 px
    // below the street line (RF.x), each mirrored and shifted by a wave (phase RF.z), fading out
    // over the street's height (RF.y) at the zone's opacity (RF.w). Positions come from
    // gl_FragCoord (pxs device pixels per target pixel) in high precision where the GPU has it
    const REFL = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define HP highp
#else
#define HP mediump
#endif
uniform vec4 RF;uniform float pxs;
vec3 refl(vec3 col){HP vec2 f=gl_FragCoord.xy*pxs;HP float py=res.y-f.y-RF.x;if(py<0.)return col;
 HP float r=floor(py*.5)*2.;HP float ys=RF.x-r-2.+py-r;if(ys<0.)return col;
 HP float xs=f.x-sin(r*.3+RF.z)*1.2*(1.+r/RF.y);float p=min(py/RF.y,1.);
 float a=RF.w*(p<.5?.55-.74*p:.36-.36*p)*step(0.,xs)*step(xs,res.x);
 return mix(col,texture2D(src,vec2(xs/res.x,1.-ys/res.y)).rgb,a);}`;
    const FS = {
      copy: H_ + 'uniform sampler2D t;void main(){gl_FragColor=texture2D(t,uv);}',
      // the picture with the street's reflection, for depth of field and bloom
      copyR:
        H_ +
        'uniform sampler2D src;uniform vec2 res;' +
        REFL +
        'void main(){gl_FragColor=vec4(refl(texture2D(src,uv).rgb),1.);}',
      bright:
        H_ +
        'uniform sampler2D t;uniform float th;void main(){vec3 c=texture2D(t,uv).rgb;float l=dot(c,vec3(.299,.587,.114));float k=smoothstep(th,th+.22,l);gl_FragColor=vec4(c*k*(.6+l),1.);}',
      blur:
        H_ +
        'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,uv).rgb*.227;c+=texture2D(t,uv+d*1.385).rgb*.316;c+=texture2D(t,uv-d*1.385).rgb*.316;c+=texture2D(t,uv+d*3.231).rgb*.070;c+=texture2D(t,uv-d*3.231).rgb*.070;gl_FragColor=vec4(c,1.);}',
      // light shafts from the moon: a radial blur of the bloom, soft enough for a quarter-size
      // pass; stored divided by 6 (the weights add up to 5.97), so the 8-bit texture never clips
      rays:
        H_ +
        'uniform sampler2D t;uniform vec2 moon;void main(){vec2 md=moon-uv;vec3 gr=vec3(0.);float dec=1.;for(int i=0;i<12;i++){gr+=texture2D(t,uv+md*(float(i)/12.)*.55).rgb*dec;dec*=.86;}gl_FragColor=vec4(gr/6.,1.);}',
      // noise for fog and frost only where it shows: the fog band and the frosted edges
      comp:
        H_ +
        '\n#define NPL ' +
        NPL +
        '\n' +
        `uniform sampler2D src,blm,wide,dofT,rays;uniform float time,bi,laneY,night,fogA,horiz;uniform vec3 tint,SP;uniform vec2 res;uniform vec4 L0,L1,L2,L3,PL[NPL];uniform vec3 PC[NPL];
   ${REFL}
   float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*vn(p);p*=2.03;a*=.5;}return v;}
   vec3 lampL(vec4 L,vec2 u,float fog){if(L.z<=0.)return vec3(0.);vec2 d=(u-L.xy)*vec2(res.x/res.y,1.);float r=length(d);float dy=max(0.,L.y-u.y);float cone=smoothstep(.0,.02,dy)*exp(-abs(d.x)*14./(1.+dy*6.))*exp(-dy*2.5);return vec3(1.,.78,.5)*L.z*(exp(-r*11.)*.16+cone*.1)*(.35+fog);}
   vec3 ptL(vec4 L,vec3 C,vec2 u,vec3 col,float fog){if(L.z<=0.)return vec3(0.);vec2 d=(u-L.xy)*vec2(res.x/res.y,1.)/abs(L.w);float r2=dot(d,d);vec3 k=L.w<0.?col*(1.-smoothstep(.25,.75,dot(col,vec3(.299,.587,.114)))):col;return C*L.z*(k*exp(-r2*2.)*1.4+exp(-sqrt(r2)*3.)*(.03+fog*.08));}
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 c=uv-.5;float r2=dot(c,c);vec3 col=refl(texture2D(src,uv).rgb);
    float dy=uv.y-laneY;float dof=smoothstep(.2,.55,dy)*.2;vec3 bl=texture2D(dofT,uv).rgb;col+=clamp(col-bl,-.1,.1)*.25*(1.-dof*2.);col=mix(col,bl,dof);
    vec3 b=texture2D(blm,uv).rgb,w=texture2D(wide,uv).rgb;col+=b*bi+w*vec3(.5,.68,1.)*.3*bi;
    float l=dot(col,vec3(.299,.587,.114));col=mix(col,col*vec3(.86,.93,1.16),(1.-smoothstep(0.,.45,l))*.4);col=mix(col,col*vec3(1.08,1.,.88),smoothstep(.5,1.,l)*.3);
    col=mix(vec3(l),col,1.2);col=(col-.5)*1.08+.5;col+=tint*.03;float fz=smoothstep(laneY-.05,horiz,uv.y)*(1.-smoothstep(horiz,horiz+.25,uv.y));float fog=fz>0.?fbm(uv*vec2(3.,7.)+vec2(time*.03,time*.008))*fz:0.;
    col+=vec3(.55,.5,.75)*fog*fogA*.13;col+=lampL(L0,uv,fog)+lampL(L1,uv,fog)+lampL(L2,uv,fog)+lampL(L3,uv,fog);vec3 pl=col;for(int i=0;i<NPL;i++)col+=ptL(PL[i],PC[i],uv,pl,fog);
    if(SP.z>0.){vec2 d=(uv-SP.xy)*vec2(res.x/res.y,1.);col+=vec3(.55,.75,1.)*SP.z*exp(-length(d)*9.)*.6;}
    col+=texture2D(rays,uv).rgb*.2*(1.+night);
    float e=max(abs(c.x),max(c.y,0.)*1.1);float fr=e>.41?smoothstep(.41,.5,e)*smoothstep(.45,.75,fbm(uv*vec2(22.,40.))):0.;col=mix(col,vec3(.85,.92,1.),fr*.16);
    col=mix(col,aces(col*1.2),.35);col*=1.-r2*.5;
    float n=fract(sin(dot(uv*res+time*61.7,vec2(12.9898,78.233)))*43758.5453);col+=(n-.5)*.016;gl_FragColor=vec4(clamp(col,0.,1.),1.);}`,
    };
    const sh = (ty, src) => {
      const s_ = gl.createShader(ty);
      gl.shaderSource(s_, src);
      gl.compileShader(s_);
      if (!gl.getShaderParameter(s_, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s_);
      return s_;
    };
    const vs = sh(gl.VERTEX_SHADER, VS),
      P = {};
    for (const k in FS) {
      const pr = gl.createProgram();
      gl.attachShader(pr, vs);
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS[k]));
      gl.bindAttribLocation(pr, 0, 'p');
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw 'link';
      P[k] = pr;
    }
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const mkTex = (w, h) => {
      const t_ = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t_);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      return t_;
    };
    const fbo = (w, h) => {
      const t_ = mkTex(w, h),
        f = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t_, 0);
      return { t: t_, f, w, h };
    };
    const srcT = mkTex();
    // the canvas is uploaded upside down for GL every frame: set once, it stays
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    // uniform location by name, looked up once per program
    const loc = (pr, k) => {
      const U = pr.u || (pr.u = {});
      return k in U ? U[k] : (U[k] = gl.getUniformLocation(pr, k));
    };
    function pass(pr, out, tex, uni) {
      gl.useProgram(pr);
      gl.bindFramebuffer(gl.FRAMEBUFFER, out ? out.f : null);
      gl.viewport(0, 0, out ? out.w : cw, out ? out.h : ch);
      let u = 0;
      for (const k in tex) {
        gl.activeTexture(gl.TEXTURE0 + u);
        gl.bindTexture(gl.TEXTURE_2D, tex[k]);
        gl.uniform1i(loc(pr, k), u);
        u++;
      }
      for (const k in uni) {
        const v = uni[k],
          l = loc(pr, k);
        if (typeof v === 'number') gl.uniform1f(l, v);
        else if (v.length === 2) gl.uniform2fv(l, v);
        else if (v.length === 3 || v.v3) gl.uniform3fv(l, v);
        else gl.uniform4fv(l, v);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    const TNT = [0, 0, 0];
    // uniforms of the passes that change, updated in place: no new objects per frame
    const BU = { th: 0 },
      PLv = new Float32Array(NPL * 4),
      PCv = Object.assign(new Float32Array(NPL * 3), { v3: true }),
      RU = { moon: new Float32Array(2) },
      CU = {
        time: 0,
        bi: 0,
        laneY: 0,
        night: 0,
        tint: TINT[0],
        res: new Float32Array(2),
        fogA: 0,
        horiz: 0,
        L0: new Float32Array(4),
        L1: new Float32Array(4),
        L2: new Float32Array(4),
        L3: new Float32Array(4),
        SP: new Float32Array(3),
        RF: new Float32Array(4),
        pxs: 1,
        'PL[0]': PLv,
        'PC[0]': PCv,
      },
      // the reflection in the half-size copy shares the composite's values
      RU2 = { res: CU.res, RF: CU.RF, pxs: 2 },
      LS = [CU.L0, CU.L1, CU.L2, CU.L3];
    // the passes of one frame [program, target (null: screen), textures, uniforms]: depth of
    // field (half size), bloom with its wide streaks and the moon's light shafts (quarter size),
    // then the composite on screen
    let F = {},
      chain = [],
      cw = 0,
      ch = 0;
    function resize(w, h) {
      // the buffers of the old size go at once, not with the context
      for (const k in F) {
        gl.deleteFramebuffer(F[k].f);
        gl.deleteTexture(F[k].t);
      }
      gc.width = w;
      gc.height = h;
      cw = w;
      ch = h;
      const h2 = [Math.max(1, w >> 1), Math.max(1, h >> 1)],
        q = [Math.max(1, w >> 2), Math.max(1, h >> 2)];
      F = {
        d1: fbo(...h2),
        d2: fbo(...h2),
        b1: fbo(...q),
        b2: fbo(...q),
        w1: fbo(...q),
        w2: fbo(...q),
        r: fbo(...q),
      };
      const blur = (dx, dy, f) => ({ d: new Float32Array([dx / f.w, dy / f.h]) });
      chain = [
        [P.copyR, F.d1, { src: srcT }, RU2],
        [P.bright, F.b1, { t: F.d1.t }, BU],
        [P.blur, F.d2, { t: F.d1.t }, blur(1, 0, F.d1)],
        [P.blur, F.d1, { t: F.d2.t }, blur(0, 1, F.d1)],
        [P.blur, F.d2, { t: F.d1.t }, blur(2, 0, F.d1)],
        [P.blur, F.d1, { t: F.d2.t }, blur(0, 2, F.d1)],
        [P.blur, F.b2, { t: F.b1.t }, blur(1, 0, F.b1)],
        [P.blur, F.b1, { t: F.b2.t }, blur(0, 1, F.b1)],
        [P.blur, F.b2, { t: F.b1.t }, blur(1.5, 0, F.b1)],
        [P.blur, F.b1, { t: F.b2.t }, blur(0, 1.5, F.b1)],
        [P.copy, F.w1, { t: F.b1.t }, {}],
        [P.blur, F.w2, { t: F.w1.t }, blur(6, 0, F.w1)],
        [P.blur, F.w1, { t: F.w2.t }, blur(9, 0, F.w1)],
        [P.rays, F.r, { t: F.b1.t }, RU],
        [P.comp, null, { src: srcT, blm: F.b1.t, wide: F.w1.t, dofT: F.d1.t, rays: F.r.t }, CU],
      ];
      // fixed for a layout: moon, street line and horizon
      RU.moon[0] = (W - 52) / W;
      RU.moon[1] = 1 - Math.max(30, G * 0.18) / H;
      CU.res[0] = cw;
      CU.res[1] = ch;
      CU.laneY = 1 - (G - 10) / H;
      CU.horiz = 1 - (G - G * 0.42) / H;
      CU.RF[0] = G * S;
      CU.RF[1] = RFH * S;
    }
    function render() {
      if (!cw) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, srcT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
      BU.th = 0.68 - night * 0.08;
      // up to four street lamps in view light the fog
      let k = 0;
      LXc.forEach((p, i) => {
        if (k > 3 || p < -30 || p > W + 30) return;
        const L = LS[k++];
        L[0] = p / W;
        L[1] = 1 - LYc[i] / H;
        L[2] = (0.85 + 0.15 * Math.sin(t * 11 + p)) * (0.8 + night * 0.5) * (2 * LKc[i] - 1);
        L[3] = 0;
      });
      while (k < 4) LS[k++].fill(0);
      CU.time = t % 100;
      CU.bi = 0.42 + night * 0.27;
      CU.night = night;
      CU.tint = zMix(TINT, TNT);
      CU.fogA = 0.6 + night * 0.6 + gust * 0.6;
      CU.RF[2] = (t * 2.4) % (2 * Math.PI);
      CU.RF[3] = reflA();
      lights();
      if (spark) {
        CU.SP[0] = spark.x / W;
        CU.SP[1] = 1 - spark.y / H;
        CU.SP[2] = spark.i;
      } else CU.SP.fill(0);
      for (const p of chain) pass(p[0], p[1], p[2], p[3]);
    }
    // fills the point lights: the burst and Rudi's aura first, then power-ups, cars, two
    // warning lights and treats, as long as there is room; stronger at night. A soft light
    // (negative radius for the shader) brightens dark parts fully and bright ones hardly: Rudi's
    // aura sits on his light fur, which would otherwise burn out yellow next to a street lamp
    function addL(px, py, r, i, c, soft) {
      if (nL >= NPL || px < -r || px > W + r) return;
      PLv.set([px / W, 1 - py / H, i, (soft ? -r : r) / H], nL * 4);
      PCv.set(c, nL * 3);
      nL++;
    }
    let nL = 0;
    function lights() {
      nL = 0;
      const nk = 0.55 + night * 0.6;
      if (pickL.i > 0) addL(pickL.x, pickL.y, 50, pickL.i * nk, PLC[pickL.k]);
      for (let i = 0; i < AURA.length; i++) {
        const v = P_[AURA[i][0]];
        if (!v) continue;
        // breathes; fades over a power-up's last second (the coat lasts until a hit)
        const a = (v === true ? 1 : Math.min(1, v)) * (calm ? 0.85 : 0.75 + 0.15 * Math.sin(t * 5));
        // lying after the last life he slides along: the glow goes with him, lower
        const down = st === 'dying' || st === 'over';
        addL(
          DX + 13 + (down ? dieX : 0),
          G + dog.h - (down ? 6 : 11),
          42,
          a * 1.25 * nk,
          PLC[AURA[i][1]],
          true,
        );
        break;
      }
      for (let i = 0; i < items.length; i++) {
        const b = items[i];
        if (b.k !== 'treat' && b.k !== 'ball') addL(b.x + 4, G + b.y + 3, 26, 0.9 * nk, PLC[b.k]);
      }
      // cars only drive where the road is shown (ROAD), on the lane below the street (see drawCars)
      const ps = persp(G + 47);
      // headlights ahead (cars face left) and red tail lights at the back
      for (let i = 0; i < cars.length; i++) {
        const c = cars[i],
          cx = (W / 2) * (1 - ps) + c.x * ps;
        addL(cx - 14 * ps, G + 50 - 5 * ps, 30, 0.9 * nk, PLC.car);
        addL(cx + CAR_T[c.bus ? 4 : c.k][0] * ps, G + 50 - 7 * ps, 14, 1.3 * nk, PLC.bcn);
      }
      // red warning lights on towers and masts, lit while they blink on; brighter at night
      for (let i = 0, n = 0; i < BCN.length && n < 2; i += 3, n++)
        addL(BCN[i], BCN[i + 1], 12, (2 + night * 3) * BCN[i + 2], PLC.bcn);
      // the taxi's roof sign
      for (let i = 0; i < cars.length; i++)
        if (cars[i].k === 3 && !cars[i].bus)
          addL(
            (W / 2) * (1 - ps) + (cars[i].x + 16.5) * ps,
            G + 50 - 15 * ps,
            12,
            1.5 * nk,
            PLC.taxi,
          );
      // neon signs, trains, zone highlights and cyclists' lamps, as far as there is room
      for (let i = 0; i < XL.length; i += 5)
        addL(XL[i], XL[i + 1], XL[i + 2], XL[i + 3] * nk, PLC[XL[i + 4]]);
      for (let i = 0; i < items.length; i++) {
        const b = items[i];
        if (b.k === 'treat') addL(b.x + 4, G + b.y + 3, 14, 0.45 * nk, PLC.treat);
      }
      PLv.fill(0, nL * 4);
    }
    // frees the GPU memory at once (in the background iOS would otherwise keep or purge it)
    function kill() {
      gc.remove();
      const ext = gl.getExtension('WEBGL_lose_context');
      if (ext && !gl.isContextLost()) ext.loseContext();
    }
    gc.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (GLP && GLP.gc === gc) glOff();
    });
    return { gc, resize, render, kill };
  } catch (e) {
    glFail = true;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
}

// the post-processing is built anew after every return from the background: iOS can drop
// the context or leave its textures undefined while the app sleeps, which smears the picture
function glOn() {
  if (GLP || glFail) return;
  GLP = initGL();
  if (!GLP) return;
  cv.after(GLP.gc);
  cv.style.visibility = 'hidden';
  if (W) GLP.resize(W * S, H * S);
}
function glOff() {
  if (!GLP) return;
  GLP.kill();
  GLP = null;
  cv.style.visibility = 'visible';
}

// iOS only ('standalone' exists only in Safari); display-mode also covers manifest "fullscreen"
const IOS_APP =
  'standalone' in navigator &&
  (navigator.standalone ||
    matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches);
// sizes the game to the viewport; true if the size changed (then everything is built anew and
// the caller draws, outside a round)
function layout() {
  const cs = getComputedStyle(scr),
    // touch devices: the screen is fixed to the viewport (see CSS) and always fills it; wide
    // desktops: it fills the viewport left of the menu column
    full = cs.position === 'fixed',
    // wide desktops (--gmin set): at least the framed game's 320 px view ahead, and portrait
    // follows the screen's own shape, which is narrower than the window there
    gmin = parseInt(cs.getPropertyValue('--gmin')),
    minW = gmin || 240,
    port = gmin ? scr.clientHeight > scr.clientWidth * 1.1 : innerHeight > innerWidth * 1.1,
    cab = scr.parentNode,
    chrome = cab.offsetHeight - scr.offsetHeight,
    avail = innerHeight - chrome - cab.offsetTop - (innerWidth > 600 ? 20 : 0);
  let w = 320,
    h = 180;
  scr.style.bottom = scr.style.height = '';
  if (full || port) {
    cab.style.maxWidth = '';
    document.documentElement.style.setProperty('--gw', 'none');
  }
  if (full) {
    // iOS home-screen app: the fixed viewport ends one status bar above the bottom edge,
    // so always size the screen to the whole display. Independent of when the viewport
    // settles (instant loads from the service worker measure too early).
    if (IOS_APP) {
      scr.style.bottom = 'auto';
      scr.style.height = (port ? Math.max : Math.min)(screen.width, screen.height) + 'px';
    }
    // logical size follows the screen's aspect ratio exactly, so nothing is stretched:
    // portrait keeps ~176 px width (closer in, Rudi and the obstacles a quarter larger than the
    // 216 px of the framed portrait view), landscape keeps ~180 px height (taller where minW asks more)
    const r = scr.clientHeight / scr.clientWidth;
    if (port) {
      h = Math.round(Math.min(520, Math.max(300, 176 * r)));
      w = Math.round(h / r);
    } else {
      w = Math.round(Math.min(480, Math.max(minW, 180 / r)));
      h = Math.round(w * r);
    }
  } else if (port) {
    w = 216;
    h = Math.round(Math.min(520, Math.max(300, (w * avail) / (scr.clientWidth || 300))));
  } else {
    cab.style.maxWidth = Math.max(280, (avail * 16) / 9) + cab.offsetWidth - scr.offsetWidth + 'px';
    document.documentElement.style.setProperty('--gw', cab.style.maxWidth);
  }
  if (w === W && h === H) return false;
  if (st === 'run') pause();
  W = w;
  H = h;
  // the road in front needs 58 px below the street: portrait, and desktop windows in landscape
  // where at least 140 px stay above it (a phone in landscape keeps its whole height for the scene)
  ROAD = port || (gmin > 0 && H - 58 >= 140);
  G = ROAD ? H - 58 : H - 22;
  RFH = ROAD ? 28 : H - G;
  // phones in portrait (the closer zoom): Rudi further left and a slower pace, so the shorter
  // view ahead leaves about as much time to react as before the zoom
  const phone = full && port && w < 200;
  DX = phone ? 14 : port ? 22 : 34;
  maxSpd = port ? 200 : 235;
  tempo = phone ? 0.87 : 1;
  cv.width = W * S;
  cv.height = H * S;
  main.imageSmoothingEnabled = false;
  if (GLP) GLP.resize(W * S, H * S);
  scr.style.aspectRatio = W + '/' + H;
  build();
  return true;
}
