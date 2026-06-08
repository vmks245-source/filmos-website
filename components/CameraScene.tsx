"use client";
import { useEffect, useRef } from "react";

export default function CameraScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    let cleanup: (() => void) | null = null;

    import("three").then((THREE) => {
      if (!mountRef.current) return;

      const container = mountRef.current;
      const size = container.offsetWidth || 480;

      // Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      container.appendChild(renderer.domElement);

      // Scene & camera
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      cam.position.set(0, 0.4, 7.5);

      // ─── MATERIALS ───
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0d1421, metalness: 0.92, roughness: 0.18 });
      const lensMat = new THREE.MeshStandardMaterial({ color: 0x111926, metalness: 0.9, roughness: 0.08 });
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x2a3855, metalness: 0.98, roughness: 0.04 });
      const accentMat = new THREE.MeshStandardMaterial({
        color: 0x1756cc, metalness: 0.5, roughness: 0.1,
        emissive: new THREE.Color(0x1756cc), emissiveIntensity: 0.35,
      });
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x0a2060, metalness: 0.0, roughness: 0.0,
        transparent: true, opacity: 0.92,
        emissive: new THREE.Color(0x1756cc), emissiveIntensity: 0.7,
      });
      const glowRingMat = new THREE.MeshStandardMaterial({
        color: 0x4a9bff, metalness: 0.3, roughness: 0.0,
        emissive: new THREE.Color(0x4a9bff), emissiveIntensity: 1.2,
      });
      const innerReflMat = new THREE.MeshStandardMaterial({
        color: 0x6ab4ff, transparent: true, opacity: 0.55,
        emissive: new THREE.Color(0x6ab4ff), emissiveIntensity: 0.6,
      });

      // ─── CAMERA GROUP ───
      const cg = new THREE.Group();

      // Body
      cg.add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 2.0), bodyMat));

      // Top grip hump
      const grip = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 1.6), bodyMat);
      grip.position.set(-0.6, 1.37, -0.1);
      cg.add(grip);

      // Front face plate
      const facePlate = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 2.2, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x0f1c2e, metalness: 0.8, roughness: 0.2 })
      );
      facePlate.position.z = 1.03;
      cg.add(facePlate);

      // Blue accent stripe (left edge)
      const stripeL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.0, 2.0), accentMat);
      stripeL.position.set(-1.73, 0, 0);
      cg.add(stripeL);

      // Blue accent stripe (top of body)
      const stripeTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.055, 2.0), accentMat);
      stripeTop.position.set(0, 1.13, 0);
      cg.add(stripeTop);

      // ─── LENS BARREL ───
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.88, 1.6, 56), lensMat);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.z = 1.9;
      cg.add(barrel);

      // Lens hood
      const hood = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 0.96, 0.18, 56), lensMat);
      hood.rotation.x = Math.PI / 2;
      hood.position.z = 2.75;
      cg.add(hood);

      // Focus ring
      const focusRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.06, 16, 56), ringMat);
      focusRing.position.z = 1.55;
      cg.add(focusRing);

      // Zoom ring
      const zoomRing = new THREE.Mesh(new THREE.TorusGeometry(0.90, 0.05, 16, 56), ringMat);
      zoomRing.position.z = 2.3;
      cg.add(zoomRing);

      // Front glow ring
      const frontRing = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.04, 16, 56), glowRingMat);
      frontRing.position.z = 2.83;
      cg.add(frontRing);

      // ─── LENS GLASS ───
      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.80, 64), glassMat);
      glass.position.z = 2.84;
      cg.add(glass);

      // Reflection rings
      const refl1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.025, 16, 64), innerReflMat);
      refl1.position.z = 2.85;
      cg.add(refl1);

      const refl2 = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.02, 16, 64), innerReflMat);
      refl2.position.z = 2.85;
      cg.add(refl2);

      // Center highlight
      const centerDot = new THREE.Mesh(
        new THREE.CircleGeometry(0.1, 32),
        new THREE.MeshStandardMaterial({
          color: 0xffffff, transparent: true, opacity: 0.75,
          emissive: new THREE.Color(0xaaccff), emissiveIntensity: 1.5,
        })
      );
      centerDot.position.z = 2.86;
      cg.add(centerDot);

      // ─── TOP ACCESSORIES ───
      const hotshoe = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.16), ringMat);
      hotshoe.position.set(0, 1.14, 0.3);
      cg.add(hotshoe);

      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 28), ringMat);
      dial.position.set(-0.95, 1.24, -0.1);
      cg.add(dial);

      for (let i = 0; i < 8; i++) {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.12), accentMat);
        const a = (i / 8) * Math.PI * 2;
        tick.position.set(-0.95 + Math.cos(a) * 0.26, 1.36, -0.1 + Math.sin(a) * 0.26);
        cg.add(tick);
      }

      const shutter = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.12, 20), accentMat);
      shutter.position.set(1.0, 1.2, 0.55);
      cg.add(shutter);

      const vf = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.48, 0.65), lensMat);
      vf.position.set(0.5, 1.35, -0.7);
      cg.add(vf);

      const vfGlass = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), glassMat);
      vfGlass.position.set(0.5, 1.35, -1.04);
      vfGlass.rotation.y = Math.PI;
      cg.add(vfGlass);

      // ─── SIDE / BACK DETAILS ───
      const lugL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.45, 0.3), ringMat);
      lugL.position.set(-1.79, 0.5, 0.5);
      cg.add(lugL);

      const batDoor = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 1.6, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x12202e, metalness: 0.7, roughness: 0.3 })
      );
      batDoor.position.set(0.4, 0, -1.03);
      cg.add(batDoor);

      [[-1.4, -0.9], [-1.4, 0.9], [1.4, -0.9], [1.4, 0.9]].forEach(([x, y]) => {
        const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 8), ringMat);
        screw.rotation.x = Math.PI / 2;
        screw.position.set(x, y, 1.04);
        cg.add(screw);
      });

      cg.rotation.y = 0.32;
      cg.rotation.x = 0.12;
      scene.add(cg);

      // ─── LIGHTING ───
      scene.add(new THREE.AmbientLight(0x445577, 0.8));

      const keyLight = new THREE.DirectionalLight(0xb0ccff, 3.0);
      keyLight.position.set(-4, 5, 6);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0x778899, 0.7);
      fillLight.position.set(4, -2, 3);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0x1756cc, 2.2);
      rimLight.position.set(1, 1, -6);
      scene.add(rimLight);

      scene.add(Object.assign(new THREE.DirectionalLight(0x6699cc, 1.0), { position: new THREE.Vector3(0, 8, 2) }));

      const lensGlowLight = new THREE.PointLight(0x4a9bff, 3.5, 6);
      lensGlowLight.position.set(0, 0, 4.5);
      scene.add(lensGlowLight);

      // ─── MOUSE TRACKING ───
      let mx = 0, my = 0;
      const onMouse = (e: MouseEvent) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("mousemove", onMouse);

      // ─── ANIMATION ───
      let frame = 0;
      let rafId = 0;
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        frame++;
        const t = frame * 0.005;

        cg.rotation.y = 0.32 + Math.sin(t * 0.25) * 0.18 + mx * 0.12;
        cg.rotation.x = 0.12 + Math.sin(t * 0.18) * 0.06 - my * 0.06;

        glassMat.emissiveIntensity = 0.55 + Math.sin(t * 2.2) * 0.18;
        glowRingMat.emissiveIntensity = 0.9 + Math.sin(t * 2.8) * 0.4;
        lensGlowLight.intensity = 3.0 + Math.sin(t * 2.2) * 0.6;

        renderer.render(scene, cam);
      };
      animate();

      const onResize = () => {
        if (!container) return;
        renderer.setSize(container.offsetWidth, container.offsetWidth);
      };
      window.addEventListener("resize", onResize);

      cleanup = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", onResize);
        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    });

    return () => { if (cleanup) cleanup(); };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", aspectRatio: "1/1", maxWidth: 520 }}
      aria-hidden="true"
    />
  );
}
