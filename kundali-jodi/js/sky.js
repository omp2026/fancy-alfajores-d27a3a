/* The opening sky in 3D: a golden moon, a turning kundali and the nine grahas in orbit, with marigold petals.
   Without WebGL the drawn moon stays; with reduced motion one still frame is shown. */
(() => {
  const stage = document.getElementById('stage'), cv = document.getElementById('sky3d'), T = self.THREE;
  if (!T || !cv) return;
  let gl; try { gl = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'low-power' }); } catch { return; }
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 80), all = new T.Group(), D = 11;
  stage.classList.add('live'); cam.position.z = D; scene.add(all, new T.AmbientLight(0xbfe6e6, .5));
  const sun = new T.DirectionalLight(0xffe6bd, .72); sun.position.set(-4, 5, 7); scene.add(sun);
  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .55, metalness: .1, ...o });

  const moon = new T.Mesh(new T.SphereGeometry(1, 48, 32), mat(0xffcf86, { emissive: 0xc9782a, emissiveIntensity: .3, roughness: .9 })); all.add(moon);
  const halo = new T.Mesh(new T.SphereGeometry(1.13, 40, 24), new T.MeshBasicMaterial({ color: 0xffdf9c, transparent: true, opacity: .13, depthWrite: false })); all.add(halo);

  // The kundali: a square, its diagonals and the inner diamond, as gold rods in front of the moon.
  const chart = new T.Group(), gold = mat(0xffb21a, { metalness: .65, roughness: .28, emissive: 0x8a4a00, emissiveIntensity: .35 }), S = .92;
  const rod = (ax, ay, bx, by, r = .019) => { const a = new T.Vector3(ax * S, ay * S, 0), b = new T.Vector3(bx * S, by * S, 0), m = new T.Mesh(new T.CylinderGeometry(r, r, a.distanceTo(b), 10), gold); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize()); chart.add(m); };
  [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].forEach(e => rod(...e, .028));
  [[-1, -1, 1, 1], [-1, 1, 1, -1], [0, -1, 1, 0], [1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1]].forEach(e => rod(...e));
  [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1], [1, 0], [-1, 0], [0, 0]].forEach(([x, y]) => { const b = new T.Mesh(new T.SphereGeometry(.052, 16, 12), gold); b.position.set(x * S, y * S, 0); chart.add(b); });
  const hold = new T.Group(); hold.position.z = 1.32; hold.add(chart); all.add(hold);

  // Nine grahas: colour, size, orbit radius, speed, tilt, start.
  const orbit = new T.Group(); orbit.rotation.set(-.42, 0, .2); all.add(orbit);
  const G = [[0xffc43a, .15, 1.72, .30, 0], [0xf1f4f7, .1, 1.72, .30, 3.3], [0xe2643c, .1, 2.02, .24, 1.1], [0x59c58a, .09, 2.02, .24, 4.1], [0xf0a63c, .17, 2.36, .17, 2.2], [0xf6d9e8, .12, 2.36, .17, 5.4], [0x6f8fd8, .13, 2.72, .12, .6], [0x8a7ec4, .09, 2.72, .12, 2.7], [0x9a7a5a, .09, 2.72, .12, 5.84]].map(([c, s, r, v, a], i) => {
    const m = new T.Mesh(new T.SphereGeometry(s * 1.25, 24, 18), mat(c, { emissive: c, emissiveIntensity: .3 }));
    if (i === 6) { const ring = new T.Mesh(new T.RingGeometry(s * 1.7, s * 2.5, 40), new T.MeshBasicMaterial({ color: 0xffdf9c, side: T.DoubleSide, transparent: true, opacity: .75 })); ring.rotation.x = 1.15; m.add(ring); }
    orbit.add(m); return { m, r, v, a };
  });
  [1.72, 2.02, 2.36, 2.72].forEach(r => { const t = new T.Mesh(new T.TorusGeometry(r, .006, 6, 140), new T.MeshBasicMaterial({ color: 0xffe3a8, transparent: true, opacity: .38 })); t.rotation.x = Math.PI / 2; orbit.add(t); });

  const pts = new Float32Array(260 * 3); for (let i = 0; i < 260; i++) { pts[i * 3] = Math.random() * 34 - 17; pts[i * 3 + 1] = Math.random() * 12 - 1; pts[i * 3 + 2] = -6 - Math.random() * 7; }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(pts, 3)); scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xfff1cf, size: .055, transparent: true, opacity: .8 })));

  const N = 46, leaf = new T.SphereGeometry(.075, 8, 6); leaf.scale(1, .18, .62);
  const petals = new T.InstancedMesh(leaf, mat(0xffffff, { side: T.DoubleSide, emissive: 0x7a3a00, emissiveIntensity: .35 }), N), P = [], o = new T.Object3D(), col = new T.Color();
  for (let i = 0; i < N; i++) { P.push({ x: Math.random() * 16 - 5, y: Math.random() * 10 - 4, z: Math.random() * 5 - 1, s: .7 + Math.random() * .8, v: .22 + Math.random() * .3, w: Math.random() * 6 }); petals.setColorAt(i, col.set(i % 2 ? 0xffb21a : 0xf47a1f)); }
  petals.frustumCulled = false; scene.add(petals);

  let w = 0, h = 0, tx = 0, ty = 0, px = 0, py = 0;
  function size() { // the moon lands exactly where the drawing has it: (385, 470), radius 196, in a 1440 x 900 picture
    w = cv.clientWidth; h = cv.clientHeight; if (!w || !h) return;
    gl.setPixelRatio(Math.min(devicePixelRatio, 1.75)); gl.setSize(w, h, false);
    const k = Math.max(w / 1440, h / 900), x = 385 * k, y = h - 430 * k, unit = h / (2 * D * Math.tan(cam.fov * Math.PI / 360));
    cam.aspect = w / h; cam.setViewOffset(w, h, w / 2 - x, h / 2 - y, w, h); all.scale.setScalar(Math.min(172 * k, w * .3) / unit);
  }
  function frame(t) {
    px += (tx - px) * .06; py += (ty - py) * .06;
    all.rotation.set(py * .16, px * .3, 0); stage.style.setProperty('--px', px.toFixed(3)); stage.style.setProperty('--py', py.toFixed(3));
    hold.rotation.y = Math.sin(t * .5) * .62; hold.rotation.x = Math.sin(t * .37) * .12; halo.scale.setScalar(1 + Math.sin(t * .9) * .018);
    for (const g of G) { const a = g.a + t * g.v; g.m.position.set(Math.cos(a) * g.r, 0, Math.sin(a) * g.r); g.m.rotation.y = t * .6; }
    P.forEach((p, i) => { o.position.set(p.x + Math.sin(t * .6 + p.w) * .5, ((p.y - t * p.v + 5) % 10 + 10) % 10 - 5, p.z); o.rotation.set(t * p.v * 4 + p.w, t * p.v * 3, p.w); o.scale.setScalar(p.s); o.updateMatrix(); petals.setMatrixAt(i, o.matrix); });
    petals.instanceMatrix.needsUpdate = true; gl.render(scene, cam);
  }
  let run = 0; const t0 = performance.now();
  const loop = n => { run = requestAnimationFrame(loop); if (w) frame((n - t0) / 1000); };
  const ro = new ResizeObserver(() => { // width is 0 while the app itself is open, so drawing stops there
    size(); cancelAnimationFrame(run); if (!w || !h) return; if (calm) frame(2); else run = requestAnimationFrame(loop);
  }); ro.observe(cv);
  if (!calm) addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  cv.addEventListener('webglcontextlost', () => { cancelAnimationFrame(run); stage.classList.remove('live'); });
})();
