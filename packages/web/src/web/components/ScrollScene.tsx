import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const W = mountRef.current.clientWidth;
    const H = mountRef.current.clientHeight;

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
    camera.position.set(0, 0, 5);

    // --- Lights ---
    const ambient = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambient);

    const redLight = new THREE.PointLight(0xe63946, 8, 10);
    redLight.position.set(2, 2, 3);
    scene.add(redLight);

    const whiteLight = new THREE.DirectionalLight(0xffffff, 1.5);
    whiteLight.position.set(-3, 3, 2);
    scene.add(whiteLight);

    const rimLight = new THREE.PointLight(0xff1a1a, 4, 8);
    rimLight.position.set(-2, -2, -2);
    scene.add(rimLight);

    // --- Group to hold all meshes ---
    const group = new THREE.Group();
    scene.add(group);

    // --- Main geometry: Icosahedron (spiky/chaotic) ---
    const mainGeo = new THREE.IcosahedronGeometry(1.3, 0);
    const mainMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.9,
      roughness: 0.15,
      wireframe: false,
    });
    const mainMesh = new THREE.Mesh(mainGeo, mainMat);
    group.add(mainMesh);

    // --- Wireframe overlay ---
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe63946,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireMesh = new THREE.Mesh(mainGeo, wireMat);
    wireMesh.scale.setScalar(1.02);
    group.add(wireMesh);

    // --- Inner glowing core ---
    const coreGeo = new THREE.OctahedronGeometry(0.5, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe63946,
      emissive: 0xe63946,
      emissiveIntensity: 1.2,
      metalness: 1,
      roughness: 0,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // --- Floating shards around ---
    const shardPositions = [
      [2.2, 0.5, 0], [-2.2, -0.3, 0],
      [0.5, 2.2, 0.5], [-0.5, -2.2, -0.5],
      [1.8, -1.5, 0.5], [-1.8, 1.5, -0.5],
    ];
    const shards: THREE.Mesh[] = [];
    shardPositions.forEach(([x, y, z]) => {
      const geo = new THREE.TetrahedronGeometry(0.18 + Math.random() * 0.1);
      const mat = new THREE.MeshStandardMaterial({
        color: Math.random() > 0.5 ? 0xe63946 : 0xffffff,
        metalness: 1,
        roughness: 0.1,
        transparent: true,
        opacity: 0.7,
      });
      const shard = new THREE.Mesh(geo, mat);
      shard.position.set(x, y, z);
      shard.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      group.add(shard);
      shards.push(shard);
    });

    // --- Particle ring ---
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 2.8 + (Math.random() - 0.5) * 0.6;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe63946,
      size: 0.03,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    // ---- GSAP Scroll Timeline ----
    // The group goes through 4 scroll "chapters":
    // 1. Hero   → slow idle spin
    // 2. About  → tilt X, move right, scale up
    // 3. Work   → flip Y, move left, scale down
    // 4. Services → roll Z, center, morph wireframe
    // 5. Skills → full chaos spin, particles spread
    // 6. Contact → settle, face camera

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });

    // Chapter 1 → 2 (Hero to About)
    tl.to(group.rotation, { x: Math.PI * 0.4, y: Math.PI * 0.6, z: 0.2, ease: "none" }, 0)
      .to(group.position, { x: 1.2, y: 0.3, ease: "none" }, 0)
      .to(group.scale, { x: 1.2, y: 1.2, z: 1.2, ease: "none" }, 0);

    // Chapter 2 → 3 (About to Work)
    tl.to(group.rotation, { x: Math.PI * 0.2, y: Math.PI * 1.4, z: -0.3, ease: "none" }, 0.25)
      .to(group.position, { x: -1, y: -0.5, ease: "none" }, 0.25)
      .to(group.scale, { x: 0.9, y: 0.9, z: 0.9, ease: "none" }, 0.25);

    // Chapter 3 → 4 (Work to Services)
    tl.to(group.rotation, { x: -Math.PI * 0.5, y: Math.PI * 2, z: Math.PI * 0.5, ease: "none" }, 0.5)
      .to(group.position, { x: 0.5, y: 0.2, ease: "none" }, 0.5)
      .to(group.scale, { x: 1.1, y: 1.1, z: 1.1, ease: "none" }, 0.5)
      .to(wireMat, { opacity: 0.6, ease: "none" }, 0.5);

    // Chapter 4 → 5 (Services to Skills)
    tl.to(group.rotation, { x: Math.PI * 0.8, y: Math.PI * 3, z: -Math.PI * 0.3, ease: "none" }, 0.75)
      .to(group.position, { x: -0.8, y: 0.4, ease: "none" }, 0.75)
      .to(group.scale, { x: 1.3, y: 1.3, z: 1.3, ease: "none" }, 0.75)
      .to(coreMat, { emissiveIntensity: 3, ease: "none" }, 0.75)
      .to(wireMat, { opacity: 0.8, ease: "none" }, 0.75);

    // Chapter 5 → 6 (Skills to Contact — settle)
    tl.to(group.rotation, { x: Math.PI * 0.1, y: Math.PI * 4, z: 0, ease: "none" }, 1)
      .to(group.position, { x: 0, y: 0, ease: "none" }, 1)
      .to(group.scale, { x: 1, y: 1, z: 1, ease: "none" }, 1)
      .to(coreMat, { emissiveIntensity: 1.2, ease: "none" }, 1)
      .to(wireMat, { opacity: 0.25, ease: "none" }, 1);

    // --- Floating shards scroll rotation ---
    shards.forEach((shard, i) => {
      gsap.to(shard.rotation, {
        x: Math.PI * 4,
        y: Math.PI * (i % 2 === 0 ? 3 : -3),
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 2 + i * 0.3,
        },
      });
    });

    // --- Idle float animation (runs always on top of scroll) ---
    gsap.to(group.position, {
      y: "+=0.15",
      duration: 2.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    gsap.to(coreMesh.rotation, {
      y: Math.PI * 2,
      duration: 3,
      ease: "none",
      repeat: -1,
    });

    gsap.to(particles.rotation, {
      y: Math.PI * 2,
      duration: 12,
      ease: "none",
      repeat: -1,
    });

    // --- Lights pulse ---
    gsap.to(redLight, {
      intensity: 12,
      duration: 1.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    // --- RAF render loop ---
    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // --- Resize ---
    const onResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frameId);
      ScrollTrigger.getAll().forEach(t => t.kill());
      renderer.dispose();
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
