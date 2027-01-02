// Turns the packed models and textures (art-*.js) into three.js objects, and holds the shared look of every surface.
// Colors are written the way people pick them on a screen; the lighting math needs them linear, so convert on the way in
{ const set0 = THREE.Color.prototype.set; THREE.Color.prototype.set = function (v) { set0.call(this, v); return typeof v === 'number' || typeof v === 'string' ? this.convertSRGBToLinear() : this; }; }

// The film look, built into every surface so weak devices get it too: less candy color, cool shadows, warm light, deeper contrast
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('return saturate( color );\n}\nvec3 CustomToneMapping', `color = saturate( color ); float gl = dot( color, vec3( .3, .58, .12 ) ); color = mix( vec3( gl ), color, .96 );
	color *= mix( vec3( .86, .97, 1.10 ), vec3( 1.05, 1., .93 ), smoothstep( .02, .5, gl ) ); color = mix( color, color * color * ( 3. - 2. * color ), .25 ); return saturate( color );
}
vec3 CustomToneMapping`);

const Art = {
  geo: {}, tex: {}, info: {}, half: false, sway: {value: 0},
  bytes(b64) { const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; },
  image(b64, half = this.half === true) { // smaller textures on weak machines
    return new Promise((ok, no) => { const url = URL.createObjectURL(new Blob([this.bytes(b64)], {type: 'image/webp'})), im = new Image();
      im.onload = () => { URL.revokeObjectURL(url); if (!half || im.width <= 256) return ok(im); const c = document.createElement('canvas'); c.width = im.width / 2; c.height = im.height / 2; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c); }; im.onerror = no; im.src = url; });
  },
  texture(im, color, tile) { const t = new THREE.Texture(im); t.flipY = false; if (color) t.encoding = THREE.sRGBEncoding; if (tile) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true; return t; },
  async load(progress) {
    const names = Object.keys(ART), total = names.length; let done = 0;
    const one = async n => {
      const o = ART[n];
      if (n === '_surf') for (const k in o) { const [c, m] = await Promise.all(o[k].map(x => this.image(x))); this.tex[k] = [this.texture(c, true, true), this.texture(m, false, true)]; }
      else if (n === '_sky') { const im = await this.image(o); this.sky = this.texture(im, true); this.sky.flipY = true; }
      else { const t = await Promise.all(o.tex.map((x, i) => this.image(x, this.half === true || this.half === 'phone' && i > 1 && !n.startsWith('arm')))); this.tex[n] = [this.texture(t[0], true), this.texture(t[1]), this.texture(t[2])]; this.geo[n] = this.geometry(o); this.info[n] = {bones: o.bones, top: o.top}; }
      delete ART[n]; progress(++done / total);
    };
    for (let i = 0; i < names.length; i += 4) { await Promise.all(names.slice(i, i + 4).map(one)); await new Promise(r => setTimeout(r)); }
  },
  geometry(o) { // positions, texture coordinates, faces, normals and bone weights, squeezed into small integers
    const b = this.bytes(o.geo).buffer, n = o.v, g = new THREE.BufferGeometry(), q = new Uint16Array(b, 0, n * 3), p = new Float32Array(n * 3); let at = n * 6;
    for (let i = 0; i < n * 3; i++) p[i] = o.lo[i % 3] + q[i] / 65535 * o.size[i % 3];
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, at, n * 2), 2, true)); at += n * 4;
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, at, o.f * 3), 1)); at += o.f * 6;
    const nr = new Int8Array(b, at, n * 3), N = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) N[i] = nr[i] / 127; g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); at += n * 3;
    if (o.skin) { g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(b.slice(at, at + n * 4)), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(b.slice(at + n * 4, at + n * 8)), 4, true)); }
    g.computeBoundingSphere(); return g;
  },
  // A sculpted thing. Its normal map carries glow in blue; the third map carries shade, roughness and metal
  material(n, o = {}) {
    const [map, normal, orm] = this.tex[n], m = new THREE.MeshStandardMaterial({map, normalMap: normal, roughnessMap: orm, metalnessMap: orm, roughness: 1, metalness: 1, envMapIntensity: 1, ...o});
    m.lit = {lamp: {value: new THREE.Color(0, 0, 0)}, lampDir: {value: new THREE.Vector3(0, 1, 0)}, hit: {value: 0}, sun: {value: 1}, glow: {value: 2.2}, face: {value: .3}, rim: {value: new THREE.Color(0, 0, 0)}};
    m.onBeforeCompile = s => { Object.assign(s.uniforms, {uLamp: m.lit.lamp, uLampDir: m.lit.lampDir, uHit: m.lit.hit, uGlow: m.lit.glow, uFace: m.lit.face, uRim: m.lit.rim});
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 uLamp, uLampDir, uRim; uniform float uHit, uGlow, uFace;\nvoid main() {')
        .replace('#include <normal_fragment_maps>', Art.normalChunk())
        .replace('#include <aomap_fragment>', `float shade = texture2D(roughnessMap, vUv).r; reflectedLight.indirectDiffuse *= shade; reflectedLight.indirectSpecular *= shade;
          vec3 toLamp = normalize((viewMatrix * vec4(uLampDir, 0.)).xyz); float face = max(0., dot(normal, normalize(vViewPosition))); totalEmissiveRadiance += (diffuseColor.rgb + .012) * (uFace * vec3(1., .96, .98) * (.35 + .65 * face)) * shade; // soft light from the viewer's side, so nobody is a silhouette
          totalEmissiveRadiance += diffuseColor.rgb * uLamp * (.35 + .65 * max(0., dot(normal, toLamp))) * shade * (1. - .6 * metalnessFactor);
          float rim = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.); totalEmissiveRadiance += (uLamp * .22 * shade + uRim * smoothstep(.25, .9, rim)) * rim;
          totalEmissiveRadiance += diffuseColor.rgb * texture2D(normalMap, vUv).b * uGlow + vec3(1., .55, .35) * uHit;`); };
    m.customProgramCacheKey = () => 'sculpt'; return m;
  },
  normalChunk() { return THREE.ShaderChunk.normal_fragment_maps.replace('texture2D( normalMap, vUv ).xyz * 2.0 - 1.0', 'vec3(texture2D( normalMap, vUv ).xy * 2.0 - 1.0, 0.)').replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale; mapN.z = sqrt(max(.05, 1. - dot(mapN.xy, mapN.xy)));'); },
  // Walls, roads and roofs: tinted per vertex, lit by lanterns worked out once at the start
  surface(n) {
    const plain = n === 'glass', [map, normal] = this.tex[plain ? 'plain' : n];
    const m = new THREE.MeshStandardMaterial({map: plain ? null : map, normalMap: normal, vertexColors: true, roughness: 1, metalness: n === 'shutter' ? .35 : plain ? .1 : 0, envMapIntensity: plain ? 1.6 : 1}); { const k = plain ? .15 : n === 'asphalt' ? .4 : n === 'casphalt' || n === 'cpaving' ? .6 : 1; m.normalScale.set(k, k); }
    m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('void main() {', 'attribute vec3 lamp; varying vec3 vLamp;\nvoid main() { vLamp = lamp;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying vec3 vLamp;\nvoid main() {').replace('#include <roughnessmap_fragment>', plain ? 'float roughnessFactor = .07;' : 'float roughnessFactor = clamp(texture2D(normalMap, vUv).b, .05, 1.);').replace('#include <normal_fragment_maps>', Art.normalChunk())
        .replace('#include <aomap_fragment>', 'totalEmissiveRadiance += (diffuseColor.rgb + .02) * (vLamp + vec3(.10, .095, .11));'); };
    m.customProgramCacheKey = () => 'surface' + (plain ? 'g' : ''); return m;
  },
};

// Collects thousands of small shapes into one mesh per surface, so the whole street draws in a few calls
const TILE = {cplaster: 3.2, cbrick: 2, casphalt: 5, cpaving: 2.4, cwood: 1.3, cplain: 2.2, leaf: 1.5, grass: 3, brick: 2, plaster: 3.2, asphalt: 5, paving: 2, tile: 1.5, wood: 1.3, shutter: 1.7, plain: 2.2, glass: 3, glow: 1};
class Batch {
  constructor(lamps = []) { this.parts = {}; this.lamps = lamps; this.on = 'plain'; this.keep = null; }
  use(n) { this.on = this.clean && ['plaster', 'brick', 'asphalt', 'paving', 'wood', 'plain'].includes(n) ? 'c' + n : n; return this; }
  geo(g, m, color, glow = false, uv = null) {
    const k = glow ? 'glow' : this.on, q = this.parts[k] = this.parts[k] || {p: [], n: [], c: [], l: [], u: [], i: []};
    const pos = g.attributes.position, nor = g.attributes.normal, tc = g.attributes.uv, col = color instanceof THREE.Color ? color : C(color), nm = new THREE.Matrix3().getNormalMatrix(m), base = q.p.length / 3, s = 1 / TILE[k], v = new THREE.Vector3(), n = new THREE.Vector3(), ox = rand(), oy = rand();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m); n.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize(); q.p.push(v.x, v.y, v.z); q.n.push(n.x, n.y, n.z);
      const shade = glow ? 1 : n.y > .9 && v.y < .1 ? 1 : (.62 + .38 * Math.min(1, Math.max(0, v.y) / 2.6)) * (n.y < -.5 ? .6 : 1); q.c.push(col.r * shade, col.g * shade, col.b * shade);
      let r = 0, G = 0, b = 0; if (!glow) for (const L of this.lamps) { const x = L.x - v.x, y = L.y - v.y, z = L.z - v.z, d = x*x + y*y + z*z; if (d < 90) { const l = Math.sqrt(d) || 1, f = Math.max(0, (x*n.x + y*n.y + z*n.z) / l) * .8 + .2, w = (1 - d / 90) ** 2 / (.5 + d * .22) * L.k * f; r += L.r * w; G += L.g * w; b += L.b * w; } } q.l.push(r, G, b);
      const [a, B] = uv ? uv(i, v, n, tc) : [tc.getX(i), tc.getY(i)]; q.u.push(a * s + (this.fix ? 0 : ox), B * s + (this.fix ? 0 : oy));
    }
    for (const x of g.index.array) q.i.push(x + base); return this;
  }
  // width, height, depth, center x y z, color, rotation, glowing?, cut into pieces this big
  box(w, h, d, x, y, z, color, rot = [0, 0, 0], glow = false, cut = 0) {
    const s = v => cut ? Math.max(1, Math.round(v / cut)) : 1, g = new THREE.BoxGeometry(w, h, d, s(w), s(h), s(d)), nn = g.attributes.normal; if (this.keep && !glow && this.solid) this.keep.push([w, h, d, x, y, z, rot]);
    return this.geo(g, at(x, y, z, rot), color, glow, (i, v, n, t) => { const a = Math.abs(nn.getX(i)) > .5, b = Math.abs(nn.getY(i)) > .5; return [t.getX(i) * (a ? d : w), t.getY(i) * (b ? d : h)]; });
  }
  tube(r0, r1, h, x, y, z, color, rot = [0, 0, 0], glow = false, n = 12) { const c = Math.PI * 2 * Math.max(r0, r1); return this.geo(new THREE.CylinderGeometry(r0, r1, h, n), at(x, y, z, rot), color, glow, (i, v, q, t) => [t.getX(i) * c, t.getY(i) * h]); }
  ball(r, x, y, z, color, sy = 1, glow = false, n = 14) { return this.geo(new THREE.SphereGeometry(r, n, Math.ceil(n * .7)), at(x, y, z).scale(new THREE.Vector3(1, sy, 1)), color, glow, (i, v, q, t) => [t.getX(i) * r * 6, t.getY(i) * r * 3]); }
  mesh() {
    const out = new THREE.Group();
    for (const k in this.parts) { const q = this.parts[k], g = new THREE.BufferGeometry(); for (const [a, b, n] of [['position', q.p, 3], ['normal', q.n, 3], ['color', q.c, 3], ['lamp', q.l, 3], ['uv', q.u, 2]]) g.setAttribute(a, new THREE.Float32BufferAttribute(b, n)); g.setIndex(q.i);
      const m = new THREE.Mesh(g, k === 'glow' ? new THREE.MeshBasicMaterial({vertexColors: true}) : Art.surface(k)); m.receiveShadow = k !== 'glow'; m.name = k; out.add(m); }
    return out;
  }
}
const at = (x, y, z, r = [0, 0, 0]) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1));

const C = h => new THREE.Color(h);
let seed = 7; const rand = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
// The last step of every frame: glow around bright things, darker corners, a touch of film grain
const Lens = {
  setup(gfx) {
    this.gfx = gfx; this.ok = gfx.capabilities.isWebGL2; if (!this.ok) return; const o = {minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, stencilBuffer: false};
    this.full = new THREE.WebGLMultisampleRenderTarget(4, 4, {...o, stencilBuffer: true}); this.full.samples = 4; this.full.texture.encoding = THREE.sRGBEncoding; this.deep = new THREE.WebGLRenderTarget(4, 4, {stencilBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter}); this.shade = new THREE.WebGLRenderTarget(4, 4, {minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false}); this.shade2 = this.shade.clone(); this.dm = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide}); this.dms = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, skinning: true}); this.small = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, {...o, depthBuffer: false}));
    const vs = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', mk = (u, f) => new THREE.ShaderMaterial({uniforms: u, vertexShader: vs, fragmentShader: 'varying vec2 vUv;' + f, depthTest: false, depthWrite: false, toneMapped: false});
    this.pick = mk({t: {value: null}, px: {value: new THREE.Vector2()}}, 'uniform sampler2D t; uniform vec2 px; void main() { vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 o = vec2(i == 0 || i == 3 ? -1. : 1., i < 2 ? -1. : 1.); vec3 s = texture2D(t, vUv + o * px).rgb; float m = max(s.r, max(s.g, s.b)); c += s * smoothstep(.72, 1., m); } gl_FragColor = vec4(c * .25, 1.); }');
    this.blur = mk({t: {value: null}, d: {value: new THREE.Vector2()}}, 'uniform sampler2D t; uniform vec2 d; void main() { vec3 c = texture2D(t, vUv).rgb * .227; c += (texture2D(t, vUv + d * 1.38).rgb + texture2D(t, vUv - d * 1.38).rgb) * .316; c += (texture2D(t, vUv + d * 3.23).rgb + texture2D(t, vUv - d * 3.23).rgb) * .070; gl_FragColor = vec4(c, 1.); }');
    this.occ = mk({d: {value: null}, px: {value: new THREE.Vector2()}, near: {value: .1}, far: {value: 900}, f: {value: new THREE.Vector2()}}, `uniform sampler2D d; uniform vec2 px, f; uniform float near, far; float up(vec4 v) { return dot(v, vec4(1. / (256. * 256. * 256.), 1. / (256. * 256.), 1. / 256., 1.) * (255. / 256.)); } float z(vec2 u) { float q = up(texture2D(d, u)); return near * far / (far - q * (far - near)); } vec3 P(vec2 u) { float e = z(u); return vec3((u * 2. - 1.) * f * e, -e); }
      void main() { vec3 p = P(vUv); if (-p.z > 90.) { gl_FragColor = vec4(1.); return; } vec3 l = p - P(vUv - vec2(px.x, 0.)), r = P(vUv + vec2(px.x, 0.)) - p, b = p - P(vUv - vec2(0., px.y)), t = P(vUv + vec2(0., px.y)) - p; vec3 dx = abs(l.z) < abs(r.z) ? l : r, dy = abs(b.z) < abs(t.z) ? b : t, n = normalize(cross(dx, dy)); float a = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.283, o = 0.;
        for (int i = 0; i < 14; i++) { float k = (float(i) + .5) / 14., an = a + float(i) * 2.4, R = 1.1 * k; vec2 s = vUv + vec2(cos(an), sin(an)) * R / (f * -p.z) * .5; vec3 v = P(s) - p; float D = length(v); o += max(0., dot(n, v / max(D, .001)) - .12) * smoothstep(1.7, .2, D); } gl_FragColor = vec4(vec3(clamp(1. - o / 14. * 2.3, 0., 1.)), 1.); }`);
    this.soft = mk({t: {value: null}, d: {value: new THREE.Vector2()}}, 'uniform sampler2D t; uniform vec2 d; void main() { float c = 0.; for (int i = -3; i < 4; i++) c += texture2D(t, vUv + d * float(i)).r; gl_FragColor = vec4(vec3(c / 7.), 1.); }');
    this.last = mk({ao: {value: null}, t: {value: null}, a: {value: null}, b: {value: null}, k: {value: 0}}, 'uniform sampler2D t, a, b, ao; uniform float k; void main() { float sh = texture2D(ao, vUv).r; vec3 c = texture2D(t, vUv).rgb * mix(vec3(.30, .29, .31), vec3(1.), sh); vec3 g = texture2D(a, vUv).rgb * .55 + texture2D(b, vUv).rgb * .75; c = 1. - (1. - c) * (1. - min(g, 1.) * .30); float l = dot(c, vec3(.3, .6, .1)); vec2 e = 1. / vec2(textureSize(t, 0)); vec3 near = (texture2D(t, vUv + vec2(e.x, 0.)).rgb + texture2D(t, vUv - vec2(e.x, 0.)).rgb + texture2D(t, vUv + vec2(0., e.y)).rgb + texture2D(t, vUv - vec2(0., e.y)).rgb) * .25; c += clamp(texture2D(t, vUv).rgb - near, -.12, .12) * .3 * sh; vec2 q = vUv - .5; c *= 1. - dot(q, q) * .22; c += (fract(sin(dot(vUv * 913. + k, vec2(12.99, 78.23))) * 43758.5) - .5) * .008; gl_FragColor = vec4(c, 1.); }');
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.last); this.quad.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.quad); this.cam = new THREE.Camera();
  },
  // How dark each corner should be: draw distances once at half size, then compare neighbors
  corners(scene, cam) {
    const w = Math.max(2, this.w >> 1), h = Math.max(2, this.h >> 1); if (this.deep.width !== w || this.deep.height !== h) { this.deep.setSize(w, h); this.shade.setSize(w, h); this.shade2.setSize(w, h); } const G = this.gfx, was = [], sh = G.shadowMap.autoUpdate; scene.traverseVisible(o => { if (o.isMesh || o.isSprite || o.isPoints) { const m = o.material; was.push([o, m]); if (o.isSprite || o.isPoints || m.transparent || m.colorWrite === false || m.isShaderMaterial || m.fog === false && !o.isInstancedMesh) { o.wasOn = true; o.visible = false; } else if (!o.isInstancedMesh) o.material = o.isSkinnedMesh ? this.dms : this.dm; else { o.wasOn = true; o.visible = false; } } });
    G.shadowMap.autoUpdate = false; const far = cam.far; cam.far = 140; cam.updateProjectionMatrix(); const fog = scene.fog, env = scene.environment; scene.environment = null; G.setRenderTarget(this.deep); const cc = G.getClearColor(new THREE.Color()).clone(), ca = G.getClearAlpha(); G.setClearColor(0xffffff, 1); G.clear(); G.render(scene, cam); G.setClearColor(cc, ca); scene.environment = env; cam.far = far; cam.updateProjectionMatrix(); G.shadowMap.autoUpdate = sh; for (const [o, m] of was) { o.material = m; if (o.wasOn) { o.visible = true; o.wasOn = false; } }
    const u = this.occ.uniforms, ty = Math.tan(cam.fov * Math.PI / 360); u.d.value = this.deep.texture; u.px.value.set(1 / w, 1 / h); u.near.value = cam.near; u.far.value = 140; u.f.value.set(ty * cam.aspect, ty); this.pass(this.occ, this.shade); const s = this.soft.uniforms; s.t.value = this.shade.texture; s.d.value.set(1 / w, 0); this.pass(this.soft, this.shade2); s.t.value = this.shade2.texture; s.d.value.set(0, 1 / h); this.pass(this.soft, this.shade);
  },
  size(w, h) { if (!this.ok) return; this.w = w; this.h = h; this.full.setSize(w, h); this.small.forEach((t, i) => t.setSize(Math.max(2, w >> (i < 2 ? 2 : 3)), Math.max(2, h >> (i < 2 ? 2 : 3)))); },
  pass(m, to) { this.quad.material = m; this.gfx.setRenderTarget(to); this.gfx.render(this.scene, this.cam); },
  finish(t) {
    const [a, b, c, d] = this.small, u = this.blur.uniforms; this.gfx.autoClear = true; this.pick.uniforms.t.value = this.full.texture; this.pick.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.pick, a);
    const go = (from, to, x, y) => { u.t.value = from.texture; u.d.value.set(x / to.width, y / to.height); this.pass(this.blur, to); }; go(a, b, 1, 0); go(b, a, 0, 1); go(a, c, 1.5, 0); go(c, d, 0, 1.5); go(d, c, 2.5, 0); go(c, d, 0, 2.5);
    const l = this.last.uniforms; l.ao.value = this.shade.texture; l.t.value = this.full.texture; l.a.value = a.texture; l.b.value = d.texture; l.k.value = t % 7; this.pass(this.last, null);
  },
};
