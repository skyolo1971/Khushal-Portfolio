import { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import cyberAvatarImg from '../../assets/cyber-avatar.jpg';

const CyberAvatar = ({ unlocked }) => {
  const frameRef = useRef(null);
  const canvasHostRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, hovering: false });
  const scanningRef = useRef(false);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let isDisposed = false;
    let rafId = null;

    const width = host.clientWidth || 380;
    const height = host.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 30);
    camera.position.set(0, 0, 4.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x070a0d, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    const geometries = [];
    const materials = [];
    const textures = [];

    // Studio & cyber rim lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.05);
    scene.add(ambient);

    const emeraldRim = new THREE.PointLight(0x10b981, 2.8, 7, 1.5);
    emeraldRim.position.set(-1.8, 0.4, 2.0);
    scene.add(emeraldRim);

    const crimsonRim = new THREE.PointLight(0xef4444, 2.8, 7, 1.5);
    crimsonRim.position.set(1.8, -0.3, 2.0);
    scene.add(crimsonRim);

    // 3D Depth-Displaced Avatar Mesh (gives subtle real 3D curvature when tilting)
    const avatarGroup = new THREE.Group();
    scene.add(avatarGroup);

    const loader = new THREE.TextureLoader();
    const avatarTex = loader.load(cyberAvatarImg, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    });
    textures.push(avatarTex);

    const segs = 48;
    const planeGeo = new THREE.PlaneGeometry(3.2, 3.2, segs, segs);
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.hypot(x / 1.4, (y - 0.1) / 1.4);
      // Gentle dome relief in the center for realistic 3D parallax depth
      const zRelief = Math.max(0, 1 - dist * dist) * 0.28;
      pos.setZ(i, zRelief);
    }
    planeGeo.computeVertexNormals();
    geometries.push(planeGeo);

    const avatarMat = new THREE.MeshStandardMaterial({
      map: avatarTex,
      roughness: 0.72,
      metalness: 0.08,
    });
    materials.push(avatarMat);

    const avatarMesh = new THREE.Mesh(planeGeo, avatarMat);
    avatarGroup.add(avatarMesh);

    // 3D Orbiting Cyber Telemetry Rings
    const outerRingGeo = new THREE.TorusGeometry(1.52, 0.012, 12, 96);
    const innerRingGeo = new THREE.TorusGeometry(1.38, 0.008, 12, 80);
    geometries.push(outerRingGeo, innerRingGeo);

    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.35,
    });
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.3,
    });
    materials.push(outerRingMat, innerRingMat);

    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.z = 0.34;
    scene.add(outerRing);

    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.z = 0.28;
    scene.add(innerRing);

    // Subtle 3D Particles orbiting the portrait
    const particleCount = 90;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const rad = 1.0 + Math.random() * 0.85;
      pPos[i3] = Math.cos(angle) * rad;
      pPos[i3 + 1] = Math.sin(angle) * rad;
      pPos[i3 + 2] = 0.2 + Math.random() * 0.9;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    geometries.push(pGeo);

    const pMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(pMat);
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth || 380;
      const h = host.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();

    const animate = () => {
      if (isDisposed) return;
      rafId = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();
      const { x, y, hovering } = pointerRef.current;
      const scanning = scanningRef.current;

      // Continuous video-like lifelike motion + smooth cursor parallax
      const idleRy = Math.sin(t * 0.85) * 0.09 + Math.sin(t * 0.42) * 0.04;
      const idleRx = Math.cos(t * 0.65) * 0.045;
      const targetRy = hovering ? x * 0.24 : idleRy;
      const targetRx = hovering ? -y * 0.18 : idleRx;
      avatarGroup.rotation.y = THREE.MathUtils.lerp(avatarGroup.rotation.y, targetRy, 0.08);
      avatarGroup.rotation.x = THREE.MathUtils.lerp(avatarGroup.rotation.x, targetRx, 0.08);
      avatarGroup.position.y = Math.sin(t * 1.5) * 0.04;

      // Subtle breathing scale & dynamic rim-light shimmer
      const breathX = 1 + Math.sin(t * 1.7) * 0.012;
      const breathY = 1 + Math.sin(t * 1.7 + 0.5) * 0.015;
      avatarGroup.scale.set(breathX, breathY, 1);

      emeraldRim.position.x = -1.8 + Math.sin(t * 1.1) * 0.35;
      emeraldRim.position.y = 0.4 + Math.cos(t * 0.9) * 0.25;
      crimsonRim.position.x = 1.8 + Math.cos(t * 1.0) * 0.35;
      crimsonRim.position.y = -0.3 + Math.sin(t * 0.8) * 0.25;

      // Subtle 3D ring tilt & rotation
      outerRing.rotation.z = t * (scanning ? 1.4 : 0.32);
      outerRing.rotation.x = targetRx * 0.8;
      outerRing.rotation.y = targetRy * 0.8;
      outerRingMat.opacity = THREE.MathUtils.lerp(
        outerRingMat.opacity,
        scanning ? 0.85 : hovering ? 0.55 : 0.34,
        0.08
      );

      innerRing.rotation.z = -t * (scanning ? 1.8 : 0.42);
      innerRing.rotation.x = -targetRx * 0.6;
      innerRing.rotation.y = targetRy * 0.6;
      innerRingMat.opacity = THREE.MathUtils.lerp(
        innerRingMat.opacity,
        scanning ? 0.75 : hovering ? 0.48 : 0.25,
        0.08
      );

      points.rotation.z = t * 0.12;
      points.rotation.y = targetRy * 0.5;

      // Pulse rim lights interactively on scan or hover
      emeraldRim.intensity = THREE.MathUtils.lerp(
        emeraldRim.intensity,
        scanning ? 6.0 : hovering ? 4.0 : 2.5,
        0.08
      );
      crimsonRim.intensity = THREE.MathUtils.lerp(
        crimsonRim.intensity,
        scanning ? 5.2 : hovering ? 3.8 : 2.5,
        0.08
      );

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleMouseMove = (e) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    pointerRef.current = { x: clampedX, y: clampedY, hovering: true };
    setTilt({ rx: -clampedY * 6, ry: clampedX * 6 });
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0, y: 0, hovering: false };
    setTilt({ rx: 0, ry: 0 });
  };

  const triggerScan = () => {
    if (scanningRef.current) return;
    scanningRef.current = true;
    setIsScanning(true);
    setTimeout(() => {
      scanningRef.current = false;
      setIsScanning(false);
    }, 1350);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Ambient Dark Glow Behind Frame */}
      <div
        className={`absolute w-[310px] h-[310px] sm:w-[395px] sm:h-[395px] rounded-full blur-2xl -z-10 transition-colors duration-500 ${
          isScanning
            ? 'bg-gradient-to-tr from-emerald-500/35 via-red-500/20 to-transparent'
            : 'bg-gradient-to-tr from-red-600/25 via-emerald-500/15 to-transparent'
        }`}
      />

      {/* Interactive Circular 3D Frame */}
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={triggerScan}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerScan();
          }
        }}
        aria-label="Interactive 3D hacker avatar — move cursor or click to scan"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 180ms ease-out',
        }}
        className="relative w-[290px] h-[290px] sm:w-[380px] sm:h-[380px] rounded-full overflow-hidden border-2 border-red-500/45 hover:border-emerald-400/70 bg-[#070A0D] shadow-2xl shadow-red-950/40 cursor-pointer select-none"
      >
        <div ref={canvasHostRef} className="w-full h-full" />

        {/* Subtle Continuous Holographic Scanlines & Live Feed Sweep */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(16, 185, 129, 0.16) 4px)',
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent animate-[liveSweep_4.5s_linear_infinite]" />

        {/* Biometric Laser Scan Sweep on Click */}
        {isScanning && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden">
            <div className="w-full h-1.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_#10b981] animate-[scanDown_1.2s_ease-in-out_forwards]" />
          </div>
        )}

        {/* HUD Status Badge */}
        <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/75 border border-emerald-500/35 font-mono text-[10px] tracking-wider text-emerald-300 whitespace-nowrap flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {isScanning
            ? 'SCANNING BIOMETRICS...'
            : unlocked
            ? 'ID: S KHUSHAL [VERIFIED]'
            : 'LIVE FEED // CLICK TO SCAN'}
        </div>
      </div>

      <style>{`
        @keyframes scanDown {
          0% { transform: translateY(-10px); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(380px); opacity: 0; }
        }
        @keyframes liveSweep {
          0% { transform: translateY(-64px); }
          100% { transform: translateY(380px); }
        }
      `}</style>
    </div>
  );
};

export default CyberAvatar;
