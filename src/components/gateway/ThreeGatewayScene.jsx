import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import figureImg from '../../assets/gateway-figure.jpg';
import blueHandImg from '../../assets/gateway-hand-blue.jpg';
import redHandImg from '../../assets/gateway-hand-red.jpg';

/**
 * Loads full-resolution studio plate with crisp border flood-fill alpha so
 * outer pitch-black space is transparent while the subject remains sharp and solid.
 */
const loadCrispStudioTexture = (
  src,
  maxAnisotropy,
  { flipX = false, floodThreshold = 12, softBottomFade = false } = {}
) =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = img.naturalWidth || 512;
      const h = img.naturalHeight || 512;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');

      if (flipX) {
        ctx.translate(w, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(img, 0, 0, w, h);

      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      const outerBg = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const trySeed = (px, py) => {
        const pos = py * w + px;
        if (outerBg[pos]) return;
        const idx = pos * 4;
        const maxCh = Math.max(data[idx], data[idx + 1], data[idx + 2]);
        if (maxCh <= floodThreshold) {
          outerBg[pos] = 1;
          queue[tail++] = pos;
        }
      };

      for (let x = 0; x < w; x++) {
        trySeed(x, 0);
        trySeed(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        trySeed(0, y);
        trySeed(w - 1, y);
      }

      while (head < tail) {
        const pos = queue[head++];
        const px = pos % w;
        const py = (pos - px) / w;
        if (px > 0) trySeed(px - 1, py);
        if (px < w - 1) trySeed(px + 1, py);
        if (py > 0) trySeed(px, py - 1);
        if (py < h - 1) trySeed(px, py + 1);
      }

      for (let y = 0; y < h; y++) {
        const ny = (y / h) * 2 - 1;
        const edgeV = Math.max(0, 1 - Math.pow(Math.abs(ny), 8));
        const botFade =
          softBottomFade && y > h * 0.88
            ? Math.max(0, 1 - (y - h * 0.88) / (h * 0.12))
            : 1;

        for (let x = 0; x < w; x++) {
          const nx = (x / w) * 2 - 1;
          const edgeH = Math.max(0, 1 - Math.pow(Math.abs(nx), 8));
          const pos = y * w + x;
          const idx = pos * 4;
          if (outerBg[pos]) {
            data[idx + 3] = 0;
          } else {
            data[idx + 3] = Math.round(edgeH * edgeV * botFade * 255);
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.anisotropy = maxAnisotropy;
      texture.needsUpdate = true;
      resolve({ texture, aspect: w / h });
    };
    img.src = src;
  });

const createContactShadowTexture = () => {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.32)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
};

/**
 * Generates LatheGeometry profiles for a realistic two-piece hard-gelatin capsule:
 * an outer cap with a chamfered seam lip sliding over a slightly narrower body.
 */
const buildGelatinCapsuleGeometries = () => {
  const capRadius = 0.075;
  const bodyRadius = 0.07;
  const barrelLen = 0.082;
  const arcSteps = 20;

  // Outer Cap (bottom lip at y = -0.004 up to pole at y = barrelLen + capRadius)
  const capPts = [
    new THREE.Vector2(bodyRadius - 0.002, -0.004),
    new THREE.Vector2(capRadius, 0.0),
    new THREE.Vector2(capRadius, barrelLen),
  ];
  for (let i = 1; i <= arcSteps; i++) {
    const theta = (i / arcSteps) * (Math.PI / 2);
    const r = Math.cos(theta) * capRadius;
    const y = barrelLen + Math.sin(theta) * capRadius;
    capPts.push(new THREE.Vector2(Math.max(0, r), y));
  }
  const capGeo = new THREE.LatheGeometry(capPts, 48);
  capGeo.computeVertexNormals();

  // Inner Body (bottom pole at y = -(barrelLen + bodyRadius) up to y = +0.012 inside cap)
  const bodyPts = [];
  for (let i = 0; i <= arcSteps; i++) {
    const theta = (i / arcSteps) * (Math.PI / 2);
    const r = Math.sin(theta) * bodyRadius;
    const y = -barrelLen - Math.cos(theta) * bodyRadius;
    bodyPts.push(new THREE.Vector2(Math.max(0, r), y));
  }
  bodyPts.push(new THREE.Vector2(bodyRadius, 0.012));
  const bodyGeo = new THREE.LatheGeometry(bodyPts, 48);
  bodyGeo.computeVertexNormals();

  return { capGeo, bodyGeo };
};

const ThreeGatewayScene = ({
  hoveredSide,
  onHoverSide,
  onSelectSide,
  launchingSide,
}) => {
  const containerRef = useRef(null);
  const hoveredRef = useRef(hoveredSide);
  const launchingRef = useRef(launchingSide);
  const callbacksRef = useRef({ onHoverSide, onSelectSide });

  useEffect(() => {
    hoveredRef.current = hoveredSide;
  }, [hoveredSide]);

  useEffect(() => {
    launchingRef.current = launchingSide;
  }, [launchingSide]);

  useEffect(() => {
    callbacksRef.current = { onHoverSide, onSelectSide };
  }, [onHoverSide, onSelectSide]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let animationFrameId = null;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020305, 0.02);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const aspect = width / height;
    const isMobile = width < 768;

    const camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 60);
    let baseCamZ = aspect < 1 ? Math.max(8.8, 4.0 / Math.max(0.42, aspect)) : 6.7;
    camera.position.set(0, 0.0, baseCamZ);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x020305, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Real studio lightbox HDRI environment via Three.js RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const geometries = [];
    const materials = [];
    const textures = [];

    // --- BALANCED STUDIO LIGHTING (Keeps red hand crisp, not dark) ---
    const ambientLight = new THREE.AmbientLight(0xf8fafc, 0.72);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(0.3, 4.0, 5.5);
    scene.add(keyLight);

    const rimTopLight = new THREE.SpotLight(0xe2e8f0, 3.0, 18, Math.PI / 4, 0.65);
    rimTopLight.position.set(0, 5.2, -1.2);
    scene.add(rimTopLight);

    // Subtle colored accents (restrained so white cuffs & palms stay clean and well-lit)
    const blueLight = new THREE.PointLight(0x60a5fa, 1.9, 6.5, 1.6);
    blueLight.position.set(-1.55, -0.3, 1.35);
    scene.add(blueLight);

    const redLight = new THREE.PointLight(0xf87171, 1.85, 6.5, 1.6);
    redLight.position.set(1.55, -0.3, 1.35);
    scene.add(redLight);

    // --- CRISP 3D DEPTH PARTICLE FIELD ---
    const particleCount = 280;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const cEmerald = new THREE.Color(0x10b981);
    const cBlue = new THREE.Color(0x38bdf8);
    const cRed = new THREE.Color(0xef4444);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 18;
      particlePositions[i3] = x;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i3 + 2] = -11 + Math.random() * 15;

      const tint = x < -1.5 ? cBlue : x > 1.5 ? cRed : cEmerald;
      particleColors[i3] = tint.r;
      particleColors[i3 + 1] = tint.g;
      particleColors[i3 + 2] = tint.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    geometries.push(particleGeo);

    const particleMat = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(particleMat);
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- UNIFIED WHITE-SUIT FIGURE & REACHING HANDS ---
    const figureGroup = new THREE.Group();
    figureGroup.position.set(0, 0.12, -2.2);
    scene.add(figureGroup);

    const handX = isMobile ? 1.12 : 1.48;
    const leftHandGroup = new THREE.Group();
    leftHandGroup.position.set(-handX, -0.5, -1.8);
    leftHandGroup.rotation.set(0.24, 0.1, -0.18);
    leftHandGroup.scale.setScalar(0.74);
    scene.add(leftHandGroup);

    const rightHandGroup = new THREE.Group();
    rightHandGroup.position.set(handX, -0.5, -1.8);
    rightHandGroup.rotation.set(0.24, -0.1, 0.18);
    rightHandGroup.scale.setScalar(0.74);
    scene.add(rightHandGroup);

    // --- PHOTOREALISTIC TRANSLUCENT GELATIN CAPSULES ---
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const { capGeo, bodyGeo } = buildGelatinCapsuleGeometries();
    geometries.push(capGeo, bodyGeo);

    const createGelatinPill = ({ capColor, bodyColor, sheenColor }) => {
      const group = new THREE.Group();

      // Contact shadow directly onto palm
      const shadowGeo = new THREE.PlaneGeometry(0.38, 0.18);
      geometries.push(shadowGeo);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      });
      materials.push(shadowMat);
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.set(0, -0.1, -0.04);
      shadowMesh.rotation.z = 0.12;
      group.add(shadowMesh);

      const spinPivot = new THREE.Group();
      group.add(spinPivot);

      const capHolder = new THREE.Group();

      const capMat = new THREE.MeshPhysicalMaterial({
        color: capColor,
        roughness: 0.05,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        sheen: 0.35,
        sheenColor: new THREE.Color(sheenColor),
        ior: 1.5,
        specularIntensity: 1.0,
        envMapIntensity: 1.25,
      });
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: bodyColor,
        roughness: 0.07,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        sheen: 0.25,
        sheenColor: new THREE.Color(sheenColor),
        ior: 1.48,
        specularIntensity: 0.95,
        envMapIntensity: 1.15,
      });
      materials.push(capMat, bodyMat);

      const capMesh = new THREE.Mesh(capGeo, capMat);
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);

      capHolder.add(capMesh, bodyMesh);
      capHolder.rotation.z = Math.PI / 2.35;
      capHolder.rotation.x = 0.34;
      spinPivot.add(capHolder);

      return { group, spinPivot, capMat, bodyMat };
    };

    const bluePill = createGelatinPill({
      capColor: 0x1d4ed8,
      bodyColor: 0x172554,
      sheenColor: 0x93c5fd,
    });
    bluePill.group.position.set(-0.02, -0.04, 0.25);
    leftHandGroup.add(bluePill.group);

    const redPill = createGelatinPill({
      capColor: 0xc81e2b,
      bodyColor: 0x7f1d1d,
      sheenColor: 0xfca5a5,
    });
    redPill.group.position.set(0.02, -0.04, 0.25);
    rightHandGroup.add(redPill.group);

    // Raycast Hitboxes
    const hitboxGeo = new THREE.BoxGeometry(2.2, 2.4, 2.0);
    geometries.push(hitboxGeo);
    const hitboxMat = new THREE.MeshBasicMaterial({ visible: false });
    materials.push(hitboxMat);

    const leftHitbox = new THREE.Mesh(hitboxGeo, hitboxMat);
    leftHitbox.userData = { side: 'blue' };
    leftHandGroup.add(leftHitbox);

    const rightHitbox = new THREE.Mesh(hitboxGeo, hitboxMat);
    rightHitbox.userData = { side: 'red' };
    rightHandGroup.add(rightHitbox);

    let figureMat = null;
    let leftHandMat = null;
    let rightHandMat = null;

    Promise.all([
      loadCrispStudioTexture(figureImg, maxAnisotropy, { floodThreshold: 12, softBottomFade: true }),
      loadCrispStudioTexture(blueHandImg, maxAnisotropy, { flipX: true, floodThreshold: 12 }),
      loadCrispStudioTexture(redHandImg, maxAnisotropy, { flipX: true, floodThreshold: 12 }),
    ]).then(([fig, blue, red]) => {
      if (isDisposed) return;

      textures.push(fig.texture, blue.texture, red.texture);

      const figH = 3.55;
      const figGeo = new THREE.PlaneGeometry(figH * fig.aspect, figH);
      geometries.push(figGeo);
      figureMat = new THREE.MeshStandardMaterial({
        map: fig.texture,
        transparent: true,
        alphaTest: 0.05,
        opacity: 0,
        roughness: 0.84,
        metalness: 0.04,
        envMapIntensity: 0.25,
        depthWrite: true,
      });
      materials.push(figureMat);
      const figMesh = new THREE.Mesh(figGeo, figureMat);
      figureGroup.add(figMesh);

      const handSize = 2.15;
      const leftGeo = new THREE.PlaneGeometry(handSize * blue.aspect, handSize);
      geometries.push(leftGeo);
      leftHandMat = new THREE.MeshStandardMaterial({
        map: blue.texture,
        transparent: true,
        alphaTest: 0.05,
        opacity: 0,
        roughness: 0.78,
        metalness: 0.03,
        envMapIntensity: 0.22,
        depthWrite: true,
      });
      materials.push(leftHandMat);
      const leftMesh = new THREE.Mesh(leftGeo, leftHandMat);
      leftHandGroup.add(leftMesh);

      const rightGeo = new THREE.PlaneGeometry(handSize * red.aspect, handSize);
      geometries.push(rightGeo);
      rightHandMat = new THREE.MeshStandardMaterial({
        map: red.texture,
        transparent: true,
        alphaTest: 0.05,
        opacity: 0,
        roughness: 0.78,
        metalness: 0.03,
        envMapIntensity: 0.22,
        depthWrite: true,
      });
      materials.push(rightHandMat);
      const rightMesh = new THREE.Mesh(rightGeo, rightHandMat);
      rightHandGroup.add(rightMesh);
    });

    // --- POINTER & RAYCASTER ---
    const pointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let pointerActive = false;

    const updatePointer = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerActive = true;
    };

    const handlePointerMove = (e) => {
      updatePointer(e.clientX, e.clientY);
      if (launchingRef.current) return;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([leftHitbox, rightHitbox], false);
      if (hits.length > 0) {
        const hitSide = hits[0].object.userData.side;
        renderer.domElement.style.cursor = 'pointer';
        if (hoveredRef.current !== hitSide) {
          callbacksRef.current.onHoverSide(hitSide);
        }
      } else {
        renderer.domElement.style.cursor = 'default';
        if (hoveredRef.current !== null) {
          callbacksRef.current.onHoverSide(null);
        }
      }
    };

    const handleClick = (e) => {
      if (launchingRef.current) return;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([leftHitbox, rightHitbox], false);
      if (hits.length > 0) {
        const hitSide = hits[0].object.userData.side;
        callbacksRef.current.onSelectSide(hitSide === 'blue' ? 'design' : 'cyber');
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const asp = w / h;
      camera.aspect = asp;
      baseCamZ = asp < 1 ? Math.max(8.8, 4.0 / Math.max(0.42, asp)) : 6.7;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let prevTime = 0;
    let syncedSpinAngle = 0;

    const animate = () => {
      if (isDisposed) return;
      animationFrameId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const dt = Math.min(0.05, elapsed - prevTime);
      prevTime = elapsed;

      const introProgress = Math.min(1, elapsed / 2.0);
      const easeOut = 1 - Math.pow(1 - introProgress, 3);

      const activeHover = hoveredRef.current;
      const activeLaunch = launchingRef.current;

      figureGroup.position.z = THREE.MathUtils.lerp(-2.2, -0.65, easeOut);
      if (figureMat) {
        const targetFigOpacity = activeLaunch ? 0.15 : activeHover ? 0.85 : 1.0;
        figureMat.opacity = THREE.MathUtils.lerp(figureMat.opacity, targetFigOpacity * easeOut, 0.07);
      }

      const floatSync = Math.sin(elapsed * 1.1) * 0.025;

      const isBlueFocused = activeHover === 'blue' || activeLaunch === 'design';
      const isBlueDimmed = activeHover === 'red' || activeLaunch === 'cyber';
      const targetLeftZ = THREE.MathUtils.lerp(-1.8, 0.68, easeOut) + (isBlueFocused ? 0.45 : isBlueDimmed ? -0.2 : 0);
      const targetLeftScale = THREE.MathUtils.lerp(0.74, 1.0, easeOut) * (isBlueFocused ? 1.05 : 1.0);

      leftHandGroup.position.z = THREE.MathUtils.lerp(leftHandGroup.position.z, targetLeftZ, 0.07);
      leftHandGroup.position.y = THREE.MathUtils.lerp(leftHandGroup.position.y, -0.5 + floatSync, 0.08);
      leftHandGroup.rotation.x = THREE.MathUtils.lerp(leftHandGroup.rotation.x, THREE.MathUtils.lerp(0.24, 0.02, easeOut), 0.06);
      leftHandGroup.scale.setScalar(THREE.MathUtils.lerp(leftHandGroup.scale.x, targetLeftScale, 0.07));
      if (leftHandMat) {
        const targetOp = isBlueDimmed ? 0.46 : 1.0;
        leftHandMat.opacity = THREE.MathUtils.lerp(leftHandMat.opacity, targetOp * easeOut, 0.07);
      }

      const isRedFocused = activeHover === 'red' || activeLaunch === 'cyber';
      const isRedDimmed = activeHover === 'blue' || activeLaunch === 'design';
      const targetRightZ = THREE.MathUtils.lerp(-1.8, 0.68, easeOut) + (isRedFocused ? 0.45 : isRedDimmed ? -0.2 : 0);
      const targetRightScale = THREE.MathUtils.lerp(0.74, 1.0, easeOut) * (isRedFocused ? 1.05 : 1.0);

      rightHandGroup.position.z = THREE.MathUtils.lerp(rightHandGroup.position.z, targetRightZ, 0.07);
      rightHandGroup.position.y = THREE.MathUtils.lerp(rightHandGroup.position.y, -0.5 + floatSync, 0.08);
      rightHandGroup.rotation.x = THREE.MathUtils.lerp(rightHandGroup.rotation.x, THREE.MathUtils.lerp(0.24, 0.02, easeOut), 0.06);
      rightHandGroup.scale.setScalar(THREE.MathUtils.lerp(rightHandGroup.scale.x, targetRightScale, 0.07));
      if (rightHandMat) {
        const targetOp = isRedDimmed ? 0.46 : 1.0;
        rightHandMat.opacity = THREE.MathUtils.lerp(rightHandMat.opacity, targetOp * easeOut, 0.07);
      }

      // Synchronized mirrored gelatin-capsule spin and vertical hover
      const spinSpeed = activeHover ? 1.5 : 0.75;
      syncedSpinAngle += dt * spinSpeed;
      const pillHoverY = Math.sin(elapsed * 1.6) * 0.015;

      bluePill.spinPivot.rotation.y = syncedSpinAngle;
      bluePill.spinPivot.position.y = pillHoverY;

      redPill.spinPivot.rotation.y = -syncedSpinAngle;
      redPill.spinPivot.position.y = pillHoverY;

      blueLight.intensity = THREE.MathUtils.lerp(blueLight.intensity, isBlueFocused ? 3.2 : isBlueDimmed ? 0.9 : 1.9, 0.08);
      redLight.intensity = THREE.MathUtils.lerp(redLight.intensity, isRedFocused ? 3.2 : isRedDimmed ? 0.9 : 1.85, 0.08);

      const posAttr = particleGeo.attributes.position;
      const arr = posAttr.array;
      const speed = activeLaunch ? 0.085 : 0.01;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        arr[i3 + 2] += speed;
        if (arr[i3 + 2] > 4.5) {
          arr[i3 + 2] = -11;
        }
      }
      posAttr.needsUpdate = true;

      let targetCamX = pointerActive ? pointer.x * 0.26 : 0;
      let targetCamY = pointerActive ? pointer.y * 0.13 : 0.0;
      let targetCamZ = baseCamZ;

      if (activeLaunch === 'design') {
        targetCamX = leftHandGroup.position.x * 0.72;
        targetCamY = -0.3;
        targetCamZ = 2.4;
      } else if (activeLaunch === 'cyber') {
        targetCamX = rightHandGroup.position.x * 0.72;
        targetCamY = -0.3;
        targetCamZ = 2.4;
      }

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.06);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.06);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.06);
      camera.lookAt(targetCamX * 0.3, -0.05, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
};

export default ThreeGatewayScene;
