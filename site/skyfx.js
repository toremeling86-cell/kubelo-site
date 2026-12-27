/* Kubelo SkyFX: Zero-grain native-Retina WebGL volumetric Norwegian Aurora Borealis
   + multi-temperature deep-space starfield with subtle orbital parallax.
   Pauses automatically when off-screen or under prefers-reduced-motion. Zero external deps. */
(function (G) {
  'use strict';

  // ---------- 1. ZERO-GRAIN VOLUMETRIC WEBGL AURORA SHADER ----------
  function initAurora(canvas, reduced) {
    if (!canvas) return { setActive: function () {} };
    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, premultipliedAlpha: true });
    if (!gl) return { setActive: function () {} };

    var VS = 'attribute vec2 aP; varying vec2 vUv; void main(){ vUv = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }';
    var FS = [
      'precision highp float;',
      'varying vec2 vUv;',
      'uniform float uT;',
      'uniform vec2 uRes;',
      'uniform vec2 uMouse;',
      'float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
      'float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }',
      'float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(0.8, 0.6, -0.6, 0.8); for(int i=0;i<4;i++){ v += a * noise(p); p = m * p * 2.02 + vec2(1.7, 9.2); a *= 0.5; } return v; }',
      'void main(){',
      '  vec2 uv = vUv;',
      '  float asp = uRes.x / max(1.0, uRes.y);',
      '  vec2 p = vec2((uv.x - 0.5) * asp, uv.y);',
      '  p.x -= (uMouse.x - 0.5) * 0.08;',
      '  // Horizon mask: keep lower 28% calm over cloud sea, fade softly into top zenith',
      '  float hMask = smoothstep(0.24, 0.44, uv.y) * smoothstep(0.98, 0.56, uv.y);',
      '  // Left-side editorial breathing mask so white typography stays 14:1 crisp',
      '  float xMask = smoothstep(0.14, 0.56, uv.x);',
      '  float t = uT * 0.14;',
      '  vec3 col = vec3(0.0);',
      '  float alphaAcc = 0.0;',
      '  // Three sweeping overlapping translucent Norwegian aurora curtains',
      '  for (int i = 0; i < 3; i++) {',
      '    float fi = float(i);',
      '    float drift = t * (0.75 + fi * 0.28) + fi * 2.4;',
      '    float wave = sin(p.x * (1.55 + fi * 0.42) + drift) * 0.14',
      '               + sin(p.x * (3.1 - fi * 0.5) - drift * 0.65) * 0.065;',
      '    float ridge = 0.36 + fi * 0.11 + wave + (p.x - 0.25) * (0.16 - fi * 0.03);',
      '    float dy = uv.y - ridge;',
      '    // Sharp luminous lower edge, long silky vertical upward curtain rays',
      '    float lower = smoothstep(-0.045, 0.025, dy);',
      '    float upper = exp(-max(0.0, dy) * (5.2 - fi * 0.7));',
      '    float rayX = p.x * (5.5 + fi * 2.4) + fbm(vec2(p.x * 1.6 + drift * 0.35, fi * 3.1)) * 2.6;',
      '    float rays = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(rayX * 2.4 + fbm(vec2(rayX * 0.5, uv.y * 1.4 - drift * 0.4)) * 3.8), 1.8);',
      '    float silk = 0.65 + 0.35 * fbm(vec2(p.x * 2.2 - drift * 0.22, uv.y * 2.8 + fi * 4.0));',
      '    float band = lower * upper * rays * silk * hMask * (0.28 + 0.72 * xMask);',
      '    // Authentic altitude emission spectrum: bright emerald-mint base -> glacial cyan -> delicate violet top',
      '    vec3 cLow = vec3(0.18, 0.96, 0.66);',
      '    vec3 cMid = vec3(0.16, 0.78, 0.88);',
      '    vec3 cTop = vec3(0.46, 0.26, 0.78);',
      '    vec3 tint = mix(cLow, cMid, smoothstep(0.02, 0.16, dy));',
      '    tint = mix(tint, cTop, smoothstep(0.14, 0.36, dy));',
      '    float w = (i == 0 ? 0.56 : i == 1 ? 0.38 : 0.26);',
      '    col += tint * band * w;',
      '    alphaAcc += band * w;',
      '  }',
      '  // Soft atmospheric emerald glow reflected into upper haze',
      '  float haze = smoothstep(0.20, 0.48, uv.y) * smoothstep(0.85, 0.42, uv.y) * xMask * 0.12;',
      '  col += vec3(0.08, 0.42, 0.36) * haze;',
      '  alphaAcc = clamp(alphaAcc * 0.92 + haze, 0.0, 0.88);',
      '  // Subtle vignette dampening on the far right behind ladder reqs for effortless readability',
      '  float readGuard = 1.0 - 0.16 * smoothstep(0.62, 0.96, uv.x) * smoothstep(0.28, 0.65, uv.y);',
      '  col *= readGuard * 1.15;',
      '  gl_FragColor = vec4(col, alphaAcc);',
      '}'
    ].join('\n');

    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var aP = gl.getAttribLocation(prog, 'aP');
    gl.enableVertexAttribArray(aP);
    gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);

    var uT = gl.getUniformLocation(prog, 'uT');
    var uRes = gl.getUniformLocation(prog, 'uRes');
    var uMouse = gl.getUniformLocation(prog, 'uMouse');

    var active = false, raf = 0, mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5, t0 = performance.now();
    if (!reduced) {
      G.addEventListener('pointermove', function (e) {
        tmx = e.clientX / Math.max(1, G.innerWidth);
        tmy = e.clientY / Math.max(1, G.innerHeight);
      }, { passive: true });
    }

    function resize() {
      // Nordlyset er mykt, så høyst 1,3 millioner punkter er nok: ellers bruker det 70 til 90 % av skjermkortet på en bred skjerm (målt på 3440 × 1440, Wing 26.12).
      var dpr = Math.min(G.devicePixelRatio || 1, 1.5, Math.sqrt(1.3e6 / Math.max(1, G.innerWidth * G.innerHeight)));
      var w = Math.max(2, Math.round(G.innerWidth * dpr));
      var h = Math.max(2, Math.round(G.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    G.addEventListener('resize', function () { if (active) { resize(); draw(performance.now()); } });

    function draw(now) {
      raf = 0;
      resize();
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform1f(uT, reduced ? 4.2 : (now - t0) / 1000 + 3.5);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (active && !reduced) raf = requestAnimationFrame(draw);
    }

    return {
      setActive: function (on) {
        on = !!on;
        if (on === active) return;
        active = on;
        if (active && !raf) raf = requestAnimationFrame(draw);
        else if (!active && raf) { cancelAnimationFrame(raf); raf = 0; }
      }
    };
  }

  // ---------- 2. DET STORE HIMMELBILDET ----------
  // Hver himmel finnes i 1376 × 768 og i 3840 × 2143 (-l), som AVIF og som WebP i reserve. Det store trengs når bildet tegnes over mer enn 2000 av skjermens piksler: på forsiden dekker det laget
  // (.atmo, 108 % av vinduet) og er forstørret 1,07 ganger, i alt 1,156. 1280 × 720 og 1440 × 900 med tetthet 1 får det lille. Telefoner får alltid det lille, også
  // når de ligger (lavere enn 500 px) og i «Side for datamaskiner» (grov peker, stående).
  function needsLarge() {
    var net = G.navigator && G.navigator.connection;
    if (net && net.saveData) return false;
    if (!G.matchMedia || !G.matchMedia('(min-width: 900px) and (min-height: 500px) and (pointer: fine), (min-width: 900px) and (min-height: 500px) and (min-aspect-ratio: 1/1)').matches) return false;
    return Math.max(G.innerWidth, G.innerHeight * 1376 / 768) * 1.156 * (G.devicePixelRatio || 1) > 2000;
  }
  // Fila skjermen trenger for himmelen src, i samme filtype. Utsnittet for telefonen (-custom-p) har ikke noe stort bilde.
  function skyFile(src) { return needsLarge() ? src.replace(/-custom\.(avif|webp)$/, '-custom-l.$1') : src; }
  // Himmelen øverst på siden: det lille bildet står til siden er lastet og det store er lest ferdig. Feiler det store, blir det lille stående.
  function sharpen(im) {
    if (!im) return;
    function swap() {
      var small = im.currentSrc || im.src, large = skyFile(small), pre = new Image();
      if (large === small || !pre.decode) return;
      pre.src = large;
      pre.decode().then(function () {
        im.decoding = 'sync'; // bildet er alt lest, så det nye står i den samme ruta som det lille går ut
        // I <picture> byttes kilden nettleseren valgte, ellers bildet selv.
        var chosen = Array.prototype.filter.call(im.parentNode.querySelectorAll('source'), function (so) { return new URL(so.srcset, document.baseURI).href === small; })[0];
        if (chosen) chosen.srcset = large;
        else im.src = large;
      }).catch(function () {});
    }
    if (document.readyState === 'complete') swap();
    else G.addEventListener('load', swap);
  }

  // Sier nettleseren at den kan AVIF, men klarer ikke å lese fila, tas AVIF-kildene bort, og WebP-fila tar over. Feilen kan ha kommet før skriptet.
  function webpOnError() {
    Array.prototype.forEach.call(document.querySelectorAll('picture > img'), function (im) {
      function webp() { Array.prototype.forEach.call(im.parentNode.querySelectorAll('source[type="image/avif"]'), function (so) { so.remove(); }); }
      if (im.currentSrc && im.complete && !im.naturalWidth) webp();
      else im.addEventListener('error', webp, { once: true });
    });
  }

  // ---------- 3. KANTEN MOT HAV, SKYER OG JORD ----------
  // Stjernene tegnes bare på himmelen over kanten i bildet bak (Tore 06.12: stjerner over skyene «ser jo veldig urealistisk ut»; Wing W2: også foran jorda).
  // Kanten i hvert himmelbilde, som brøkdel av bildets høyde (0 er øverst), i like steg fra venstre kant (første tall) til høyre (siste). Ett tall: kanten er rett.
  // Målt i pikslene: den første raden ovenfra der lysstyrken (median over 9 px sideveis, så stjernene i fotoet er borte) faller brått (havet og skyene under den lyse
  // himmelen ved horisonten) eller stiger over mørket (glorien over jorda). Hvert punkt er det høyeste innenfor ± 1/64 av bredden, rundet oppover i bildet.
  // Det store bildet (-l) har den samme kanten som det lille, i begge filtypene. Utsnittet for telefonen (-p) er 462 av de 1376 (fra 494 for skyene og 457 for jorda og
  // soloppgangen), og havet 354.
  // Havet og skyene er rette, så hele linja har kantens høyeste punkt. Byttes et bilde, må kanten måles på nytt: e2e landing-stjerner finner det.
  var GROUND = {
    'sky-horizon-custom': { w: 1376, h: 768, y: [0.614] },
    'sky-horizon-custom-p': { w: 354, h: 768, y: [0.614] },
    'sky-summit-custom': { w: 1376, h: 768, y: [0.596] },
    'sky-summit-custom-p': { w: 462, h: 768, y: [0.596] },
    'sky-zenith-custom-p': { w: 462, h: 768, y: [0.653, 0.647, 0.643, 0.640, 0.638, 0.636, 0.636, 0.636, 0.637, 0.638, 0.642, 0.647, 0.653] },
    'sky-sunrise-custom-p': { w: 462, h: 768, y: [0.722, 0.717, 0.714, 0.711, 0.710, 0.709, 0.709, 0.709, 0.709, 0.712, 0.715, 0.718, 0.722] },
    'sky-zenith-custom': { w: 1376, h: 768, y: [0.815, 0.790, 0.766, 0.747, 0.730, 0.713, 0.699, 0.686, 0.677, 0.666, 0.658, 0.651, 0.645, 0.641, 0.639, 0.636, 0.636, 0.636, 0.638, 0.639, 0.645, 0.651, 0.657, 0.665, 0.677, 0.686, 0.699, 0.713, 0.729, 0.747, 0.768, 0.790, 0.816] },
    'sky-sunrise-custom': { w: 1376, h: 768, y: [0.835, 0.820, 0.804, 0.791, 0.779, 0.768, 0.756, 0.748, 0.739, 0.731, 0.726, 0.720, 0.716, 0.712, 0.710, 0.710, 0.709, 0.709, 0.710, 0.713, 0.717, 0.721, 0.726, 0.733, 0.739, 0.748, 0.757, 0.770, 0.782, 0.794, 0.807, 0.822, 0.839] }
  };
  var EDGE_STEP = 8; // kanten regnes ut for hver 8. CSS-piksel i bredden
  // Den lyse stripa under kanten (gløden over jorda og soloppgangen), som brøkdel av bildets høyde: fra kanten og så langt ned som lysstyrken er over en femdel av toppen
  // (målt midt i bildet 06.12: jorda 0,638–0,712, soloppgangen 0,710–0,790). Hav og skyer har ingen stripe. Tekst skal ikke stå på den (K7, 06.12).
  var STRIPE = { 'sky-zenith-custom': 0.075, 'sky-zenith-custom-p': 0.075, 'sky-sunrise-custom': 0.085, 'sky-sunrise-custom-p': 0.085 };

  // Navnet i GROUND og STRIPE for en fil: uten mappe og filtype, og uten -l for det store bildet.
  function nameOf(src) { return src.slice(src.lastIndexOf('/') + 1).split('?')[0].replace(/(-l)?\.(avif|webp)$/, ''); }

  // Kanten der bildene står nå: y i vinduet for hver EDGE_STEP px, den høyeste av bildene som synes. Leser utlegget (getBoundingClientRect med transform,
  // object-fit: cover og object-position), så den følger størrelsen, parallaksen og overgangene. Uten bilde med bakke: Infinity (bare himmel).
  function initGround(stage, reduced) {
    var imgs = stage && stage.querySelectorAll ? Array.prototype.slice.call(stage.querySelectorAll('img')) : [];
    var edge = new Float32Array(0);
    // Fila bildet viser eller skal vise: <picture> velger etter media, og et bilde som ikke er hentet ennå, har stien i data-sky-src (kildene i data-sky-srcset). Filtypen betyr ikke noe her.
    function fileOf(im) {
      var src = im.currentSrc;
      var pic = im.parentNode;
      if (!src && pic && pic.nodeName === 'PICTURE') {
        var sources = pic.querySelectorAll('source');
        for (var i = 0; i < sources.length && !src; i++) {
          var media = sources[i].getAttribute('media');
          if (!media || (G.matchMedia && G.matchMedia(media).matches)) src = (sources[i].getAttribute('srcset') || sources[i].getAttribute('data-sky-srcset') || '').split(/[\s,]/)[0];
        }
      }
      src = src || im.getAttribute('src') || im.getAttribute('data-sky-src') || '';
      return nameOf(src);
    }
    // Et lag på forsiden synes når det er på, eller mens det toner ut (redusert bevegelse: bare laget som er på, for der tegnes stjernene bare én gang).
    function shown(im) {
      var layer = im.closest ? im.closest('.atmo') : null;
      if (!layer || layer.classList.contains('on')) return true;
      return !reduced && parseFloat(G.getComputedStyle(layer).opacity) > 0.01;
    }
    function place(v, free, k) {
      if (/%$/.test(v)) return free * parseFloat(v) / 100;
      if (/px$/.test(v)) return parseFloat(v) * k;
      return free * (v === 'left' || v === 'top' ? 0 : v === 'right' || v === 'bottom' ? 1 : 0.5);
    }
    function along(ys, u) {
      if (ys.length === 1) return ys[0];
      var f = Math.min(1, Math.max(0, u)) * (ys.length - 1), i = Math.min(ys.length - 2, Math.floor(f));
      return ys[i] + (ys[i + 1] - ys[i]) * (f - i);
    }
    return {
      measure: function (W) {
        var n = Math.ceil(W / EDGE_STEP) + 2;
        if (edge.length !== n) edge = new Float32Array(n);
        edge.fill(Infinity);
        for (var g = 0; g < imgs.length; g++) {
          var im = imgs[g], p = GROUND[fileOf(im)];
          if (!p || !shown(im)) continue;
          var r = im.getBoundingClientRect();
          if (r.width < 1 || r.height < 1) continue;
          var s = Math.max(r.width / p.w, r.height / p.h), dw = p.w * s, dh = p.h * s;
          var pos = (G.getComputedStyle(im).objectPosition || '50% 50%').split(' ');
          var k = r.width / Math.max(1, im.offsetWidth);
          var ox = r.left + place(pos[0], r.width - dw, k), oy = r.top + place(pos[1] || '50%', r.height - dh, k);
          for (var c = 0; c < n; c++) {
            var y = oy + dh * along(p.y, (c * EDGE_STEP - ox) / dw);
            if (y < edge[c]) edge[c] = y;
          }
        }
      },
      // Kanten ved x: den høyeste av de to nærmeste punktene.
      at: function (x) {
        if (edge.length < 2) return Infinity;
        var c = Math.max(0, Math.min(edge.length - 2, Math.floor(x / EDGE_STEP)));
        return Math.min(edge[c], edge[c + 1]);
      }
    };
  }

  /**
   * Kanten og stripa i ett himmelbilde (et <img> med object-fit: cover), slik bildet står nå: at(x) er kantens y i vinduet ved x, og stripe er høyden på den lyse
   * stripa under kanten i px (0 for hav og skyer). Uten bakke i bildet: at(x) er Infinity. Brukes av 404 (K7, 06.12) og av ligaene på forsiden (27.12) for å holde teksten unna stripa.
   */
  function groundOf(im) {
    var name = nameOf(im.currentSrc || im.getAttribute('src') || im.getAttribute('data-sky-src') || ''), p = GROUND[name];
    var r = im.getBoundingClientRect();
    if (!p || r.width < 1 || r.height < 1) return { at: function () { return Infinity; }, stripe: 0 };
    var s = Math.max(r.width / p.w, r.height / p.h), dw = p.w * s, dh = p.h * s;
    var pos = (G.getComputedStyle(im).objectPosition || '50% 50%').split(' ');
    var k = r.width / Math.max(1, im.offsetWidth);
    var f = function (v, free) { return /%$/.test(v) ? free * parseFloat(v) / 100 : /px$/.test(v) ? parseFloat(v) * k : free * 0.5; };
    var ox = r.left + f(pos[0], r.width - dw), oy = r.top + f(pos[1] || '50%', r.height - dh);
    var stripe = (STRIPE[name] || 0) * dh;
    return {
      at: function (x) {
        var u = Math.min(1, Math.max(0, (x - ox) / dw)), ys = p.y;
        if (ys.length === 1) return oy + dh * ys[0];
        var q = u * (ys.length - 1), i = Math.min(ys.length - 2, Math.floor(q));
        return oy + dh * (ys[i] + (ys[i + 1] - ys[i]) * (q - i));
      },
      stripe: stripe
    };
  }

  // ---------- 4. NATIVE-RETINA MULTI-TEMPERATURE STARFIELD + RARE SHOOTING STAR ----------
  function initStars(canvas, reduced) {
    webpOnError();
    if (!canvas) return { setMode: function () {} };
    sharpen(canvas.parentNode.querySelector('img[src]'));
    var ctx = canvas.getContext('2d');
    if (!ctx) return { setMode: function () {} };
    var ground = initGround(canvas.parentNode, reduced);

    var rngSeed = 4219;
    function rand() { rngSeed = (rngSeed * 16807) % 2147483647; return (rngSeed - 1) / 2147483646; }
    var palette = ['255,255,255', '214,230,255', '255,246,226', '196,222,255'];
    var stars = [];
    for (var i = 0; i < 155; i++) {
      var yBias = Math.pow(rand(), 1.35) * 0.84; // naturally denser higher up in the sky
      var x = rand(), m = Math.pow(rand(), 2.6);
      stars.push({
        x: x,
        y: yBias,
        // Lyset følger størrelsen: mange små og svake, få store og sterke. En stor og svak prikk ser ut som støv på en tett skjerm.
        r: 0.45 + m * 0.95,
        a: 0.3 + m * 0.5 + rand() * 0.15,
        spd: 0.45 + rand() * 1.4,
        ph: rand() * Math.PI * 2,
        c: palette[Math.floor(rand() * palette.length)],
        depth: 0.2 + rand() * 0.8
      });
    }

    var W = 1, H = 1, dpr = 1, fin = 1, targetDensity = 0.42, density = 0.42, allowMeteor = false;
    var meteor = null, nextMeteorAt = performance.now() + 5200;
    var raf = 0, hidden = false;

    function resize() {
      dpr = Math.min(G.devicePixelRatio || 1, 3.2);
      fin = Math.sqrt(Math.min(3.2, Math.max(1, G.devicePixelRatio || 1))); // på en tett skjerm er prikkene mindre og klarere; på en skjerm med tetthet 1 er det ingen forskjell
      W = Math.max(1, G.innerWidth);
      H = Math.max(1, G.innerHeight);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    // Med redusert bevegelse tegnes stjernene bare når himmelen bytter. Lerretet tømmes når størrelsen endres, så da tegnes de på nytt (og kanten måles i den nye størrelsen).
    G.addEventListener('resize', function () { resize(); if (reduced && !hidden) loop(performance.now()); });
    document.addEventListener('visibilitychange', function () {
      hidden = document.hidden;
      if (!hidden && !raf && !reduced) raf = requestAnimationFrame(loop);
    });

    function loop(now) {
      raf = 0;
      if (hidden) return;
      density += (targetDensity - density) * 0.04;
      var scrollFrac = Math.min(1, Math.max(0, G.scrollY / Math.max(1, document.documentElement.scrollHeight - H)));
      ctx.clearRect(0, 0, W, H);
      ground.measure(W);
      // Stjernene tones ut over et bånd over kanten og står minst GAP px over den (med radien), som en ekte himmel der stjernene blekner mot horisonten.
      var GAP = 6, band = Math.max(24, Math.min(64, H * 0.06));

      var t = now * 0.001;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var tw = reduced ? 0.85 : (0.62 + 0.38 * Math.sin(t * s.spd + s.ph));
        var r = s.r / fin, alpha = Math.min(1, s.a * tw * density * fin);
        var sy = s.y * H - scrollFrac * 34 * s.depth;
        if (sy < -4 || sy > H + 4) continue;
        var room = ground.at(s.x * W) - GAP - r - sy;
        if (room <= 0) continue;
        if (room < band) alpha *= room / band;
        if (alpha < 0.025) continue;
        ctx.fillStyle = 'rgba(' + s.c + ',' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(s.x * W, sy, r, 0, 6.2832);
        ctx.fill();
      }

      // Ultra-subtle silent shooting star ONLY in Orbit / Zenith deep space (rare & tasteful!)
      if (!reduced && allowMeteor) {
        if (!meteor && now >= nextMeteorAt) {
          meteor = {
            x: W * (0.18 + Math.random() * 0.58),
            y: H * (0.08 + Math.random() * 0.24),
            vx: 520 + Math.random() * 240,
            vy: 150 + Math.random() * 90,
            t0: now,
            dur: 680
          };
          nextMeteorAt = now + 9500 + Math.random() * 7500;
        }
        if (meteor) {
          var k = (now - meteor.t0) / meteor.dur;
          if (k >= 1) { meteor = null; }
          else {
            var env = Math.sin(k * Math.PI);
            var dtSec = (now - meteor.t0) / 1000;
            var hx = meteor.x + meteor.vx * dtSec;
            var hy = meteor.y + meteor.vy * dtSec;
            var tail = 0.14;
            var tx = hx - meteor.vx * tail;
            var ty = hy - meteor.vy * tail;
            // Stjerneskuddet slutter før det når kanten.
            if (hy + 2 > ground.at(hx) - GAP || ty + 2 > ground.at(tx) - GAP) { meteor = null; }
          }
          if (meteor) {
            var grd = ctx.createLinearGradient(hx, hy, tx, ty);
            grd.addColorStop(0, 'rgba(245,248,255,' + (0.78 * env).toFixed(3) + ')');
            grd.addColorStop(1, 'rgba(180,215,255,0)');
            ctx.strokeStyle = grd;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(hx, hy);
            ctx.stroke();
          }
        }
      } else {
        meteor = null;
      }

      if (!reduced) raf = requestAnimationFrame(loop);
    }

    raf = requestAnimationFrame(loop);
    return {
      setMode: function (skyName) {
        targetDensity = skyName === 'clouds' ? 0.52 : skyName === 'aurora' ? 0.82 : (skyName === 'space' || skyName === 'earth' || skyName === 'rise') ? 1.0 : 0.34;
        allowMeteor = (skyName === 'space' || skyName === 'earth');
        if (reduced) loop(performance.now());
      }
    };
  }

  G.KubeloSkyFX = { initAurora: initAurora, initStars: initStars, groundOf: groundOf, skyFile: skyFile };
})(window);
