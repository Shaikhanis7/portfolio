import { useEffect, useRef } from "react";
import * as THREE from "three";

function createGlowTexture() {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.28, "rgba(255, 255, 255, 0.72)");
  grad.addColorStop(0.65, "rgba(255, 255, 255, 0.16)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export default function NeuralCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const getSize = () => ({ w: window.innerWidth, h: window.innerHeight });
    const { w, h } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(w, h);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060b, 0.026);

    const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 180);
    camera.position.set(0, 0, 17);

    const glowTex = createGlowTexture();
    const disposables = [];
    const track = (item) => {
      if (item) disposables.push(item);
      return item;
    };

    const rand = (min, max) => min + Math.random() * (max - min);

    /* ── LAYER 1: Soft Vertex-Colored Atmospheric Starfield ───────── */
    const starCount = isMobile ? 520 : 1400;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0xe2e8f0),
      new THREE.Color(0x93c5fd),
      new THREE.Color(0x67e8f9),
      new THREE.Color(0xc4b5fd),
    ];

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = rand(-36, 36);
      starPos[i * 3 + 1] = rand(-32, 22);
      starPos[i * 3 + 2] = rand(-34, -4);
      const col = palette[i % palette.length];
      starCol[i * 3] = col.r;
      starCol[i * 3 + 1] = col.g;
      starCol[i * 3 + 2] = col.b;
    }

    const starGeo = track(new THREE.BufferGeometry());
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
    const starMat = track(
      new THREE.PointsMaterial({
        size: isMobile ? 0.16 : 0.19,
        map: glowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      })
    );
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    /* ── LAYER 2: Living Neural Lattice + Synaptic Light Pulses ───── */
    const nodeCount = isMobile ? 38 : 68;
    const baseNodes = [];
    const curNodes = [];
    const nodePhases = [];
    const nodePosArr = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const v = new THREE.Vector3(rand(-17, 17), rand(-16, 12), rand(-11, 2));
      baseNodes.push(v);
      curNodes.push(v.clone());
      nodePhases.push({
        sx: rand(0.35, 0.85),
        sy: rand(0.35, 0.85),
        ax: rand(0.18, 0.45),
        ay: rand(0.18, 0.45),
        ph: rand(0, Math.PI * 2),
      });
      nodePosArr[i * 3] = v.x;
      nodePosArr[i * 3 + 1] = v.y;
      nodePosArr[i * 3 + 2] = v.z;
    }

    const edgePairs = [];
    const edgeThreshold = isMobile ? 5.6 : 6.0;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (baseNodes[i].distanceTo(baseNodes[j]) < edgeThreshold) {
          edgePairs.push([i, j]);
        }
      }
    }

    const networkGroup = new THREE.Group();
    const nodeGeo = track(new THREE.BufferGeometry());
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePosArr, 3));
    const nodeMat = track(
      new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: isMobile ? 0.26 : 0.3,
        map: glowTex,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      })
    );
    networkGroup.add(new THREE.Points(nodeGeo, nodeMat));

    const edgePosArr = new Float32Array(edgePairs.length * 6);
    const edgeGeo = track(new THREE.BufferGeometry());
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(edgePosArr, 3));
    const edgeMat = track(
      new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      })
    );
    networkGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

    // Traveling synaptic pulses along real edges
    const pulseCount = Math.min(isMobile ? 10 : 20, edgePairs.length);
    const pulses = Array.from({ length: pulseCount }, () => ({
      edgeIdx: Math.floor(Math.random() * Math.max(1, edgePairs.length)),
      t: Math.random(),
      speed: rand(0.16, 0.36),
      dir: Math.random() > 0.5 ? 1 : -1,
    }));
    const pulsePosArr = new Float32Array(pulseCount * 3);
    const pulseGeo = track(new THREE.BufferGeometry());
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePosArr, 3));
    const pulseMat = track(
      new THREE.PointsMaterial({
        color: 0x67e8f9,
        size: isMobile ? 0.34 : 0.42,
        map: glowTex,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      })
    );
    networkGroup.add(new THREE.Points(pulseGeo, pulseMat));
    scene.add(networkGroup);

    /* ── LAYER 3: Sculptural AI Gyroscope Core (Hero Upper-Right) ── */
    const heroOrbGroup = new THREE.Group();
    heroOrbGroup.position.set(isMobile ? 2.4 : 6.4, isMobile ? 1.8 : 0.6, -4.5);

    const coreIcoGeo = track(new THREE.IcosahedronGeometry(isMobile ? 2.1 : 2.75, 1));
    const coreWireMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.11,
      })
    );
    const coreWire = new THREE.Mesh(coreIcoGeo, coreWireMat);
    heroOrbGroup.add(coreWire);

    // Luminous vertices on the icosahedron shell
    const corePointsMat = track(
      new THREE.PointsMaterial({
        color: 0x60a5fa,
        size: 0.24,
        map: glowTex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    heroOrbGroup.add(new THREE.Points(coreIcoGeo, corePointsMat));

    // Inner crystalline octahedron
    const innerGeo = track(new THREE.OctahedronGeometry(isMobile ? 1.05 : 1.35, 0));
    const innerMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      })
    );
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    heroOrbGroup.add(innerCore);

    // Two sleek architectural orbital rings
    const ring1Geo = track(new THREE.TorusGeometry(isMobile ? 3.1 : 4.05, 0.016, 12, 96));
    const ring1Mat = track(
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.22,
      })
    );
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.15, 0);
    heroOrbGroup.add(ring1);

    const ring2Geo = track(new THREE.TorusGeometry(isMobile ? 3.65 : 4.85, 0.012, 12, 110));
    const ring2Mat = track(
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.16,
      })
    );
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0);
    heroOrbGroup.add(ring2);

    // Dotted orbital satellite particles around ring1
    const orbitDotCount = isMobile ? 36 : 64;
    const orbitPos = new Float32Array(orbitDotCount * 3);
    const orbitRadius = isMobile ? 3.38 : 4.45;
    for (let i = 0; i < orbitDotCount; i++) {
      const a = (i / orbitDotCount) * Math.PI * 2;
      orbitPos[i * 3] = Math.cos(a) * orbitRadius;
      orbitPos[i * 3 + 1] = Math.sin(a) * orbitRadius;
      orbitPos[i * 3 + 2] = 0;
    }
    const orbitDotGeo = track(new THREE.BufferGeometry());
    orbitDotGeo.setAttribute("position", new THREE.BufferAttribute(orbitPos, 3));
    const orbitDotMat = track(
      new THREE.PointsMaterial({
        color: 0x22d3ee,
        size: 0.14,
        map: glowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const orbitDots = new THREE.Points(orbitDotGeo, orbitDotMat);
    orbitDots.rotation.set(Math.PI * 0.42, -Math.PI * 0.2, 0);
    heroOrbGroup.add(orbitDots);

    scene.add(heroOrbGroup);

    /* ── LAYER 4: Flowing Signal-Wave Ribbon (Projects / Mid Scroll) */
    const waveCols = isMobile ? 30 : 54;
    const waveRows = isMobile ? 14 : 22;
    const waveCount = waveCols * waveRows;
    const wavePos = new Float32Array(waveCount * 3);
    const waveCol = new Float32Array(waveCount * 3);
    const waveBase = [];
    const cBlue = new THREE.Color(0x3b82f6);
    const cCyan = new THREE.Color(0x22d3ee);
    const cViolet = new THREE.Color(0xa78bfa);

    let wIdx = 0;
    for (let r = 0; r < waveRows; r++) {
      const zn = r / (waveRows - 1);
      for (let col = 0; col < waveCols; col++) {
        const xn = col / (waveCols - 1);
        const x = (xn - 0.5) * 34;
        const z = (zn - 0.5) * 14;
        waveBase.push({ x, z, xn, zn });
        wavePos[wIdx * 3] = x;
        wavePos[wIdx * 3 + 1] = 0;
        wavePos[wIdx * 3 + 2] = z;

        const mixed = cBlue.clone().lerp(cCyan, xn).lerp(cViolet, zn * 0.4);
        waveCol[wIdx * 3] = mixed.r;
        waveCol[wIdx * 3 + 1] = mixed.g;
        waveCol[wIdx * 3 + 2] = mixed.b;
        wIdx++;
      }
    }

    const waveGeo = track(new THREE.BufferGeometry());
    waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePos, 3));
    waveGeo.setAttribute("color", new THREE.BufferAttribute(waveCol, 3));
    const waveMat = track(
      new THREE.PointsMaterial({
        size: isMobile ? 0.14 : 0.17,
        map: glowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      })
    );
    const waveMesh = new THREE.Points(waveGeo, waveMat);
    waveMesh.position.set(0, -8.5, -8.5);
    waveMesh.rotation.x = 0.24;
    scene.add(waveMesh);

    /* ── LAYER 5: Distant Section Accent Polyhedra (Subtle Depth) ── */
    const midKnotGeo = track(new THREE.TorusKnotGeometry(1.85, 0.38, isMobile ? 64 : 110, 16));
    const midKnotMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x6366f1,
        wireframe: true,
        transparent: true,
        opacity: 0.065,
      })
    );
    const midKnot = new THREE.Mesh(midKnotGeo, midKnotMat);
    midKnot.position.set(isMobile ? -3.4 : -8.5, -7.2, -7.5);
    scene.add(midKnot);

    const lowDodecaGroup = new THREE.Group();
    lowDodecaGroup.position.set(isMobile ? 2.8 : 7.8, -14.2, -6.5);
    const lowDodecaGeo = track(new THREE.DodecahedronGeometry(2.3, 0));
    const lowDodecaWire = new THREE.Mesh(
      lowDodecaGeo,
      track(
        new THREE.MeshBasicMaterial({
          color: 0x34d399,
          wireframe: true,
          transparent: true,
          opacity: 0.085,
        })
      )
    );
    lowDodecaGroup.add(lowDodecaWire);
    lowDodecaGroup.add(
      new THREE.Points(
        lowDodecaGeo,
        track(
          new THREE.PointsMaterial({
            color: 0x22d3ee,
            size: 0.2,
            map: glowTex,
            transparent: true,
            opacity: 0.55,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      )
    );
    scene.add(lowDodecaGroup);

    /* ── Interaction & Scroll Choreography ──────────────────────── */
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollProgress = 0;
    let smoothScroll = 0;
    let paused = false;

    const onPointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      const next = getSize();
      camera.aspect = next.w / next.h;
      camera.updateProjectionMatrix();
      renderer.setSize(next.w, next.h);
    };

    const onVisibility = () => {
      paused = document.visibilityState === "hidden";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    onScroll();

    let raf = 0;
    let t = 0;

    const updateGeometry = (dt) => {
      // Animate living neural nodes
      const nAttr = nodeGeo.attributes.position;
      for (let i = 0; i < nodeCount; i++) {
        const b = baseNodes[i];
        const p = nodePhases[i];
        const x = b.x + Math.sin(t * p.sx + p.ph) * p.ax;
        const y = b.y + Math.cos(t * p.sy + p.ph) * p.ay;
        curNodes[i].set(x, y, b.z);
        nAttr.array[i * 3] = x;
        nAttr.array[i * 3 + 1] = y;
      }
      nAttr.needsUpdate = true;

      // Sync neural edges with drifting nodes
      const eAttr = edgeGeo.attributes.position;
      for (let i = 0; i < edgePairs.length; i++) {
        const a = curNodes[edgePairs[i][0]];
        const b = curNodes[edgePairs[i][1]];
        const o = i * 6;
        eAttr.array[o] = a.x;
        eAttr.array[o + 1] = a.y;
        eAttr.array[o + 2] = a.z;
        eAttr.array[o + 3] = b.x;
        eAttr.array[o + 4] = b.y;
        eAttr.array[o + 5] = b.z;
      }
      eAttr.needsUpdate = true;

      // Advance synaptic light pulses along edges
      if (edgePairs.length > 0) {
        const pAttr = pulseGeo.attributes.position;
        for (let i = 0; i < pulseCount; i++) {
          const pulse = pulses[i];
          pulse.t += pulse.speed * dt * pulse.dir;
          if (pulse.t > 1 || pulse.t < 0) {
            pulse.edgeIdx = Math.floor(Math.random() * edgePairs.length);
            pulse.dir = Math.random() > 0.5 ? 1 : -1;
            pulse.t = pulse.dir > 0 ? 0 : 1;
          }
          const [iA, iB] = edgePairs[pulse.edgeIdx];
          const a = curNodes[iA];
          const b = curNodes[iB];
          pAttr.array[i * 3] = a.x + (b.x - a.x) * pulse.t;
          pAttr.array[i * 3 + 1] = a.y + (b.y - a.y) * pulse.t;
          pAttr.array[i * 3 + 2] = a.z + (b.z - a.z) * pulse.t;
        }
        pAttr.needsUpdate = true;
      }

      // Undulate architectural signal-wave field
      const wAttr = waveGeo.attributes.position;
      for (let i = 0; i < waveCount; i++) {
        const wb = waveBase[i];
        const y =
          Math.sin(wb.x * 0.24 + t * 0.85) * 0.72 +
          Math.cos(wb.z * 0.38 - t * 0.65) * 0.45;
        wAttr.array[i * 3 + 1] = y;
      }
      wAttr.needsUpdate = true;
    };

    // Initial vertex sync so reduced-motion still renders cleanly
    updateGeometry(0);

    let lastTime = performance.now();

    const animate = (now) => {
      raf = requestAnimationFrame(animate);
      if (paused) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      smoothX += (pointerX - smoothX) * 0.045;
      smoothY += (pointerY - smoothY) * 0.045;
      smoothScroll += (scrollProgress - smoothScroll) * 0.06;

      // Smooth camera descent & subtle spatial parallax
      const targetCamY = -smoothScroll * 13.5;
      camera.position.x = smoothX * 1.1 + Math.sin(smoothScroll * Math.PI) * 0.9;
      camera.position.y = targetCamY + smoothY * 0.6;
      camera.position.z = 17 - Math.sin(smoothScroll * Math.PI) * 1.4;
      camera.lookAt(0, targetCamY - 0.6, -5);

      if (!prefersReducedMotion) {
        t += dt;
        updateGeometry(dt);

        stars.rotation.y = t * 0.015;
        networkGroup.rotation.y = Math.sin(t * 0.14) * 0.08;

        // Sculptural Hero AI Core rotation & subtle pointer response
        heroOrbGroup.rotation.y = t * 0.14 + smoothX * 0.22;
        heroOrbGroup.rotation.x = Math.sin(t * 0.25) * 0.12 - smoothY * 0.18;
        innerCore.rotation.x = -t * 0.35;
        innerCore.rotation.y = -t * 0.26;
        ring1.rotation.z = t * 0.22;
        ring2.rotation.z = -t * 0.16;
        orbitDots.rotation.z = t * 0.18;

        // Mid & lower scroll sculptural accents
        midKnot.rotation.x = t * 0.12;
        midKnot.rotation.y = t * 0.18;
        lowDodecaGroup.rotation.x = -t * 0.1;
        lowDodecaGroup.rotation.y = t * 0.16;
      }

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      disposables.forEach((d) => d.dispose?.());
      glowTex?.dispose?.();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}
