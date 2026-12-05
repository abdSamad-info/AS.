import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { useTheme } from "../context/ThemeContext";

const NODE_COUNT = 28;
const MAX_CONNECTION_DIST = 3.8;
const MAX_LINE_VERTICES = NODE_COUNT * NODE_COUNT * 2;

// Pre-allocated scratch helpers (zero GC inside animation loop)
const _dummyMatrix = new THREE.Matrix4();
const _dummyQuat = new THREE.Quaternion();
const _dummyScale = new THREE.Vector3(1, 1, 1);
const _dummyPos = new THREE.Vector3();
const _dummyEuler = new THREE.Euler();

interface NodeParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  scale: number;
}

export default function Scroll3DLine() {
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);
  const canvasMountRef = useRef<HTMLDivElement>(null);

  // Sync theme without tearing down WebGL context
  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  // Smooth scroll progress for both SVG spine and 3D module
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
    restDelta: 0.001,
  });

  useEffect(() => {
    const mountEl = canvasMountRef.current;
    if (!mountEl || typeof window === "undefined") return;

    // Software WebGL probe (SwiftShader / llvmpipe / WARP)
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement("canvas");
        const gl = probeCanvas.getContext("webgl2");
        if (!gl) return true;
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || "");
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const getViewportSize = () => {
      const w = Math.max(mountEl.clientWidth || document.documentElement.clientWidth || window.innerWidth, 1);
      const h = Math.max(mountEl.clientHeight || window.innerHeight, 1);
      return { w, h };
    };

    const initialSize = getViewportSize();

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    const targetDpr = isSoftwareGl || initialSize.w < 768 ? 1 : Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(targetDpr);
    renderer.setSize(initialSize.w, initialSize.h, false);
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.maxWidth = "100%";
    renderer.domElement.style.maxHeight = "100%";
    renderer.domElement.style.display = "block";
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflections for metallic crystalline core
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      48,
      initialSize.w / initialSize.h,
      0.1,
      100
    );
    camera.position.set(0, 0, initialSize.w < 768 ? 14.5 : 11);

    // Balanced warm/cool lighting rig
    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 1.15);
    scene.add(fillLight);

    // =========================================================================
    // 1. COMPOSITE 3D ARCHITECTURAL MODULE (Multi-part THREE.Group)
    // =========================================================================
    const moduleGroup = new THREE.Group();
    const updateModulePlacement = (w: number) => {
      if (w < 640) {
        moduleGroup.position.set(0.35, 1.85, -3.2);
        moduleGroup.scale.setScalar(0.55);
      } else if (w < 1024) {
        moduleGroup.position.set(2.2, 0.7, -2.2);
        moduleGroup.scale.setScalar(0.8);
      } else {
        moduleGroup.position.set(3.6, 0.35, -1.8);
        moduleGroup.scale.setScalar(1.0);
      }
    };
    updateModulePlacement(initialSize.w);
    scene.add(moduleGroup);

    // Part A: Outer Geodesic Wireframe Lattice
    const outerIcoRaw = new THREE.IcosahedronGeometry(2.15, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerIcoRaw, 1);
    outerIcoRaw.dispose();
    const outerWireMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.28,
    });
    const outerLattice = new THREE.LineSegments(outerEdgesGeo, outerWireMat);
    moduleGroup.add(outerLattice);

    // Part B: Precision Gyroscope Rings
    const ringGeo1 = new THREE.TorusGeometry(2.55, 0.012, 8, 72);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.9,
      roughness: 0.25,
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    moduleGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.82, 0.009, 8, 72);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.42,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI * 0.32;
    ring2.rotation.x = -Math.PI * 0.18;
    moduleGroup.add(ring2);

    // Part C: Inner Faceted Metallic Core + Sharp Edge Overlay
    const coreGeo = new THREE.OctahedronGeometry(0.92, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.92,
      roughness: 0.18,
      transparent: true,
      opacity: 0.65,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    moduleGroup.add(coreMesh);

    const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo, 1);
    const coreEdgesMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.55,
    });
    const coreEdges = new THREE.LineSegments(coreEdgesGeo, coreEdgesMat);
    coreMesh.add(coreEdges);

    // Part D: Orbiting Satellite Markers + Radial Tether Lines
    const satGeo = new THREE.OctahedronGeometry(0.085, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.7,
      roughness: 0.25,
      transparent: true,
      opacity: 0.85,
    });
    const satelliteOffsets: [number, number, number][] = [
      [2.55, 0, 0],
      [-2.55, 0, 0],
      [0, 2.55, 0],
      [0, -2.55, 0],
      [0, 0, 2.55],
      [0, 0, -2.55],
    ];
    const satellites: THREE.Mesh[] = [];
    const tetherPoints: THREE.Vector3[] = [];
    for (const [sx, sy, sz] of satelliteOffsets) {
      const sat = new THREE.Mesh(satGeo, satMat);
      sat.position.set(sx, sy, sz);
      moduleGroup.add(sat);
      satellites.push(sat);
      tetherPoints.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(sx, sy, sz));
    }
    const tetherGeo = new THREE.BufferGeometry().setFromPoints(tetherPoints);
    const tetherMat = new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.24,
    });
    const tetherLines = new THREE.LineSegments(tetherGeo, tetherMat);
    moduleGroup.add(tetherLines);

    // =========================================================================
    // 2. CONNECTED NODE-LINE CONSTELLATION NETWORK (InstancedMesh + LineSegments)
    // =========================================================================
    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    const particles: NodeParticle[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 20,
        y: (Math.random() - 0.5) * 14,
        z: (Math.random() - 0.5) * 6 - 3.5,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.22,
        vz: (Math.random() - 0.5) * 0.12,
        scale: 0.85 + Math.random() * 0.35,
      });
    }

    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.55,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    instancedNodes.frustumCulled = false;
    networkGroup.add(instancedNodes);

    const linePositions = new Float32Array(MAX_LINE_VERTICES * 3);
    const lineGeo = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeo.setAttribute("position", linePosAttr);
    lineGeo.setDrawRange(0, 0);

    const networkLineMat = new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.22,
    });
    const connectionLines = new THREE.LineSegments(lineGeo, networkLineMat);
    connectionLines.frustumCulled = false;
    networkGroup.add(connectionLines);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track scroll & pointer smoothly
    let scrollProgressTarget = 0;
    let scrollProgressDamped = 0;
    let pointerXTarget = 0;
    let pointerYTarget = 0;
    let pointerXDamped = 0;
    let pointerYDamped = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressTarget = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    updateScrollTarget();

    const handlePointerMove = (e: PointerEvent) => {
      pointerXTarget = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerYTarget = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const handleResize = () => {
      const { w, h } = getViewportSize();
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 14.5 : 11;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl || w < 768 ? 1 : Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(w, h, false);
      updateModulePlacement(w);
      updateScrollTarget();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(mountEl);

    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Animation loop with software WebGL pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const applyThemePalette = (dark: boolean) => {
      if (dark) {
        outerWireMat.color.setHex(0x3b82f6);
        outerWireMat.opacity = 0.22;
        ringMat1.color.setHex(0x64748b);
        ringMat1.opacity = 0.34;
        ringMat2.color.setHex(0x3b82f6);
        ringMat2.opacity = 0.32;
        coreMat.color.setHex(0x1e293b);
        coreMat.opacity = 0.5;
        coreEdgesMat.color.setHex(0x60a5fa);
        coreEdgesMat.opacity = 0.42;
        satMat.color.setHex(0x3b82f6);
        satMat.opacity = 0.65;
        tetherMat.color.setHex(0x64748b);
        tetherMat.opacity = 0.18;
        nodeMat.color.setHex(0x3b82f6);
        nodeMat.opacity = 0.42;
        networkLineMat.color.setHex(0x64748b);
        networkLineMat.opacity = 0.16;
      } else {
        outerWireMat.color.setHex(0x2563eb);
        outerWireMat.opacity = 0.17;
        ringMat1.color.setHex(0x475569);
        ringMat1.opacity = 0.22;
        ringMat2.color.setHex(0x2563eb);
        ringMat2.opacity = 0.22;
        coreMat.color.setHex(0xcbd5e1);
        coreMat.opacity = 0.42;
        coreEdgesMat.color.setHex(0x1d4ed8);
        coreEdgesMat.opacity = 0.34;
        satMat.color.setHex(0x2563eb);
        satMat.opacity = 0.55;
        tetherMat.color.setHex(0x64748b);
        tetherMat.opacity = 0.14;
        nodeMat.color.setHex(0x2563eb);
        nodeMat.opacity = 0.34;
        networkLineMat.color.setHex(0x475569);
        networkLineMat.opacity = 0.13;
      }
    };

    let lastTheme: boolean | null = null;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      // Skip GPU work while browser tab is hidden to prevent battery/CPU waste
      if (document.hidden) {
        frameId = window.setTimeout(tick, 300);
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (lastTheme !== isDarkRef.current) {
        lastTheme = isDarkRef.current;
        applyThemePalette(lastTheme);
      }

      // Exponentially damp scroll & pointer targets
      scrollProgressDamped = THREE.MathUtils.damp(
        scrollProgressDamped,
        scrollProgressTarget,
        4.5,
        delta
      );
      pointerXDamped = THREE.MathUtils.damp(pointerXDamped, pointerXTarget, 3.5, delta);
      pointerYDamped = THREE.MathUtils.damp(pointerYDamped, pointerYTarget, 3.5, delta);

      // Animate Composite 3D Module with scroll + pointer + idle rotation
      moduleGroup.rotation.y = elapsed * 0.14 + scrollProgressDamped * Math.PI * 1.4 + pointerXDamped * 0.25;
      moduleGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.12 + scrollProgressDamped * 0.65 - pointerYDamped * 0.18;
      ring1.rotation.z = elapsed * 0.22;
      ring2.rotation.z = -elapsed * 0.18;
      coreMesh.rotation.y = -elapsed * 0.35;
      coreMesh.rotation.x = elapsed * 0.22;

      for (let i = 0; i < satellites.length; i++) {
        satellites[i].rotation.y = elapsed * 0.8 + i;
      }

      // Update spatial constellation particles & dynamic connection segments
      let vertexIndex = 0;
      const maxDistSq = MAX_CONNECTION_DIST * MAX_CONNECTION_DIST;

      for (let i = 0; i < NODE_COUNT; i++) {
        const p = particles[i];
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        p.z += p.vz * delta;

        if (p.x > 10.5) p.x = -10.5;
        else if (p.x < -10.5) p.x = 10.5;

        if (p.y > 7.5) p.y = -7.5;
        else if (p.y < -7.5) p.y = 7.5;

        if (p.z > -0.5) p.z = -6.5;
        else if (p.z < -6.5) p.z = -0.5;

        _dummyPos.set(p.x, p.y, p.z);
        _dummyEuler.set(elapsed * 0.4 + i, elapsed * 0.3 + i, 0);
        _dummyQuat.setFromEuler(_dummyEuler);
        _dummyScale.setScalar(p.scale);
        _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
        instancedNodes.setMatrixAt(i, _dummyMatrix);

        // Compute pairwise connections (j > i)
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dz = p.z - q.z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq && vertexIndex + 2 <= MAX_LINE_VERTICES) {
            const offset = vertexIndex * 3;
            linePositions[offset] = p.x;
            linePositions[offset + 1] = p.y;
            linePositions[offset + 2] = p.z;
            linePositions[offset + 3] = q.x;
            linePositions[offset + 4] = q.y;
            linePositions[offset + 5] = q.z;
            vertexIndex += 2;
          }
        }
      }

      instancedNodes.instanceMatrix.needsUpdate = true;
      linePosAttr.needsUpdate = true;
      lineGeo.setDrawRange(0, vertexIndex);

      // Gentle scroll parallax on constellation network
      networkGroup.position.y = (scrollProgressDamped - 0.5) * 2.2;
      networkGroup.rotation.y = pointerXDamped * 0.08 + scrollProgressDamped * 0.22;
      networkGroup.rotation.x = -pointerYDamped * 0.05;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      // Dispose all geometries, materials, and environment textures cleanly
      outerEdgesGeo.dispose();
      outerWireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      coreEdgesGeo.dispose();
      coreEdgesMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      tetherGeo.dispose();
      tetherMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      networkLineMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === mountEl) {
        mountEl.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 w-full max-w-[100vw] h-[100dvh] z-0 overflow-hidden select-none"
    >
      {/* Layer A: Softly Blurred Atmospheric Three.js 3D Module & Node-Line Network */}
      <div
        ref={canvasMountRef}
        className="absolute inset-0 w-full h-full overflow-hidden blur-[2.5px] opacity-65 dark:opacity-55 scale-[1.02]"
      />

      {/* Layer B: Smoothly Animated, Softly Blurred Connecting Spine Ribbon */}
      <svg
        className="w-full h-full max-w-full absolute inset-0 blur-[1.5px] opacity-25 sm:opacity-35"
        viewBox="0 0 1440 1000"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="scrollCurveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--palette-blue-dark)" stopOpacity="0.25" />
            <stop offset="35%" stopColor="var(--accent-color)" stopOpacity="0.75" />
            <stop offset="70%" stopColor="var(--secondary-mid)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="spinePulseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--palette-glow)" stopOpacity="0.95" />
            <stop offset="50%" stopColor="var(--secondary-bright)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Faint Ambient Guide Track */}
        <path
          d="M 720 -20
             C 940 140, 1020 260, 720 420
             C 420 580, 480 760, 720 1020"
          stroke="var(--accent-color)"
          strokeOpacity="0.14"
          strokeWidth="1.5"
          strokeDasharray="6 10"
          fill="none"
        />

        {/* Soft Wide Halo Behind Scroll-Drawn Ribbon */}
        <motion.path
          d="M 720 -20
             C 940 140, 1020 260, 720 420
             C 420 580, 480 760, 720 1020"
          stroke="url(#scrollCurveGrad)"
          strokeOpacity="0.22"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          style={{
            pathLength: smoothProgress,
          }}
        />

        {/* Primary Smooth Scroll-Drawn Connecting Ribbon */}
        <motion.path
          d="M 720 -20
             C 940 140, 1020 260, 720 420
             C 420 580, 480 760, 720 1020"
          stroke="url(#scrollCurveGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          style={{
            pathLength: smoothProgress,
          }}
        />

        {/* Continuous Gentle Flowing Light Pulse Along the Ribbon (Pure CSS, Zero JS Overhead) */}
        <path
          d="M 720 -20
             C 940 140, 1020 260, 720 420
             C 420 580, 480 760, 720 1020"
          stroke="url(#spinePulseGrad)"
          strokeOpacity="0.7"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          className="spine-pulse-path"
        />

        {/* Subtle Architectural Waypoint Rings */}
        {[
          { cx: 882, cy: 196 },
          { cx: 720, cy: 420 },
          { cx: 536, cy: 670 },
        ].map((node, i) => (
          <g key={i}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="11"
              stroke="var(--accent-color)"
              strokeOpacity="0.22"
              strokeWidth="1"
              fill="none"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="3"
              fill="var(--secondary-bright)"
              opacity="0.55"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
