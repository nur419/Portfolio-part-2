"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    /* ── Scene & Camera ── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
    camera.position.set(0, 0, 8);

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(0x111122, 0.5));

    const light1 = new THREE.PointLight(0x00d4ff, 3, 30);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xa855f7, 2, 30);
    light2.position.set(-5, -3, 3);
    scene.add(light2);

    const light3 = new THREE.PointLight(0xf59e0b, 1.5, 20);
    light3.position.set(0, -5, 2);
    scene.add(light3);

    /* ── Main torus knot ── */
    const torusGeo = new THREE.TorusKnotGeometry(1.8, 0.5, 200, 20, 2, 3);

    const torusMat = new THREE.MeshPhongMaterial({
      color:    0x00d4ff,
      emissive: 0x003344,
      shininess: 120,
    });
    const torusKnot = new THREE.Mesh(torusGeo, torusMat);
    scene.add(torusKnot);

    const wireMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, opacity: 0.15, transparent: true });
    const wireframe = new THREE.Mesh(torusGeo, wireMat);
    scene.add(wireframe);

    /* ── Floating icosahedra ── */
    const icoData: { x: number; y: number; z: number; color: number; emissive: number }[] = [
      { x:  4,  y:  2,   z: -1, color: 0x00d4ff, emissive: 0x002233 },
      { x: -4,  y:  1.5, z: -2, color: 0xa855f7, emissive: 0x1a0033 },
      { x:  3,  y: -2.5, z:  0, color: 0xf59e0b, emissive: 0x1a0a00 },
      { x: -3,  y: -2,   z:  1, color: 0x10b981, emissive: 0x001a0e },
      { x:  0,  y:  3.5, z: -3, color: 0xff6b6b, emissive: 0x1a0000 },
    ];

    type FloatObj = { mesh: THREE.Object3D; rx: number; ry: number; floatSpeed?: number; floatOffset?: number; origY?: number };
    const objects: FloatObj[] = [];

    objects.push({ mesh: torusKnot, rx: 0.004, ry: 0.007 });
    objects.push({ mesh: wireframe,  rx: 0.004, ry: 0.007 });

    icoData.forEach(({ x, y, z, color, emissive }) => {
      const geo = new THREE.IcosahedronGeometry(0.3 + Math.random() * 0.3, 0);
      const mat = new THREE.MeshPhongMaterial({ color, emissive, shininess: 80 });
      const ico = new THREE.Mesh(geo, mat);
      ico.position.set(x, y, z);
      scene.add(ico);
      objects.push({
        mesh: ico,
        rx: (Math.random() - 0.5) * 0.02,
        ry: (Math.random() - 0.5) * 0.02,
        floatSpeed: Math.random() * 0.02 + 0.01,
        floatOffset: Math.random() * Math.PI * 2,
        origY: y,
      });
    });

    /* ── Rings ── */
    for (let i = 0; i < 3; i++) {
      const geo = new THREE.TorusGeometry(3 + i * 0.8, 0.02, 8, 100);
      const mat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, opacity: 0.1 - i * 0.02, transparent: true });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.x = (i * Math.PI) / 4;
      ring.rotation.y = (i * Math.PI) / 3;
      scene.add(ring);
      objects.push({ mesh: ring, rx: 0.001 * (i + 1), ry: 0.002 * (i + 1) });
    }

    /* ── Particles ── */
    const count = 300;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat     = new THREE.PointsMaterial({ color: 0x00d4ff, size: 0.05, transparent: true, opacity: 0.6 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ── Mouse ── */
    let mouseX = 0, mouseY = 0;
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    /* ── Animation loop ── */
    let t = 0;
    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.016;

      objects.forEach((obj) => {
        obj.mesh.rotation.x += obj.rx;
        obj.mesh.rotation.y += obj.ry;
        if (obj.floatSpeed && obj.origY !== undefined) {
          (obj.mesh as THREE.Mesh).position.y =
            obj.origY + Math.sin(t * obj.floatSpeed * 60 * 0.05 + (obj.floatOffset ?? 0)) * 0.5;
        }
      });

      particles.rotation.y += 0.0005;

      camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 1.0 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      light1.position.x = Math.sin(t * 0.5) * 6;
      light1.position.z = Math.cos(t * 0.5) * 6;
      light2.position.x = Math.cos(t * 0.3) * -6;
      light2.position.z = Math.sin(t * 0.3) * 6;

      renderer.render(scene, camera);
    };
    animate();

    /* ── Resize ── */
    const onResize = () => {
      if (!canvas) return;
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}
