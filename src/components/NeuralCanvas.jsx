import { useEffect, useRef } from "react";
import * as THREE from "three";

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

    const getSize = () => ({
      w: window.innerWidth,
      h: window.innerHeight,
    });

    const { w, h } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070c, 0.032);

    const camera = new THREE.PerspectiveCamera(52, w / h, 0.1, 160);
    camera.position.set(0, 0, 16);

    const rand = (min, max) => min + Math.random() * (max - min);

    // Layer 1: Atmospheric star field (subtle depth)
    const starCount = isMobile ? 450 : 1200;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = rand(-34, 34);
      starPositions[i * 3 + 1] = rand(-28, 28);
      starPositions[i * 3 + 2] = rand(-32, -4);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.055,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Layer 2: Precision neural constellation graph
    const nodeCount = isMobile ? 42 : 76;
    const nodes = [];
    const nodePos = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const v = new THREE.Vector3(rand(-17, 17), rand(-13, 13), rand(-10, 2));
      nodes.push(v);
      nodePos[i * 3] = v.x;
      nodePos[i * 3 + 1] = v.y;
      nodePos[i * 3 + 2] = v.z;
    }

    const networkGroup = new THREE.Group();
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePos, 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });
    networkGroup.add(new THREE.Points(nodeGeo, nodeMat));

    const edgeVerts = [];
    const threshold = isMobile ? 5.2 : 5.8;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < threshold) {
          edgeVerts.push(
            nodes[i].x, nodes[i].y, nodes[i].z,
            nodes[j].x, nodes[j].y, nodes[j].z
          );
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(edgeVerts), 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.12,
    });
    networkGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));
    scene.add(networkGroup);

    // Layer 3: Subtle geometric wireframe focal accent
    const icoGeo = new THREE.IcosahedronGeometry(3.6, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.045,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(7.5, 1.5, -6);
    scene.add(ico);

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollTargetY = 0;

    const onPointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTargetY = (window.scrollY / maxScroll) * -4.2;
    };

    const onResize = () => {
      const next = getSize();
      camera.aspect = next.w / next.h;
      camera.updateProjectionMatrix();
      renderer.setSize(next.w, next.h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let raf = 0;
    let elapsed = 0;

    const animate = () => {
      elapsed += 0.003;
      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      camera.position.x = smoothX * 0.9;
      camera.position.y += (scrollTargetY + smoothY * 0.55 - camera.position.y) * 0.06;
      camera.lookAt(0, camera.position.y * 0.45, -4);

      if (!prefersReducedMotion) {
        stars.rotation.y = elapsed * 0.08;
        networkGroup.rotation.y = Math.sin(elapsed * 0.4) * 0.12;
        networkGroup.rotation.x = Math.cos(elapsed * 0.3) * 0.06;
        ico.rotation.x += 0.0014;
        ico.rotation.y += 0.002;
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      starGeo.dispose();
      starMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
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
