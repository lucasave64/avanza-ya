import { useState, useRef, useEffect } from "react";
import * as THREE from "three";
import { ChevronLeft, ChevronRight, Rotate3D, Sparkles, Layers, FileText, Check } from "lucide-react";

// Flavour specifications from SUNFIZZ prompt
interface Flavour {
  id: number;
  name: string;
  liquid: number;
  cap: number;
  labelInk: number;
  fruit: string;
  tagline: string;
  desc: string;
  calories: string;
}

const FLAVOURS: Flavour[] = [
  {
    id: 0,
    name: "PEACH FIZZ",
    liquid: 0xF27A3C,
    cap: 0xE25B45,
    labelInk: 0xE8673E,
    fruit: "Durazno / Peach",
    tagline: "18% pure fruit juice · Sparkling natural soda",
    desc: "18% peach juice, never from concentrate. Bright, refreshing and naturally crisp with fine bubbles.",
    calories: "92 kcal / 330ml"
  },
  {
    id: 1,
    name: "APRICOT FIZZ",
    liquid: 0xF39A2E,
    cap: 0xE58A2A,
    labelInk: 0xE8942F,
    fruit: "Damasco / Apricot",
    tagline: "Sun-drenched ripe apricot pulp · Zero added sugar",
    desc: "Golden orchard apricots blended with delicate carbonation. Pure fruit richness without syrupy heaviness.",
    calories: "88 kcal / 330ml"
  },
  {
    id: 2,
    name: "ROSE FIZZ",
    liquid: 0xEC6E8F,
    cap: 0xD9567A,
    labelInk: 0xD9567A,
    fruit: "Pétalos de Rosa / Rose",
    tagline: "Botanical floral infusion · Soft effervescence",
    desc: "Delicate botanical infusion with mountain spring water and a velvety aromatic sparkle.",
    calories: "78 kcal / 330ml"
  },
  {
    id: 3,
    name: "BLOOD ORANGE",
    liquid: 0xD63A2C,
    cap: 0xC7332B,
    labelInk: 0xC7332B,
    fruit: "Naranja Sanguínea",
    tagline: "Intense Mediterranean citrus · Vibrant zest",
    desc: "Rich ruby blood orange juice, cold-pressed with tart complexity and lively natural fizz.",
    calories: "94 kcal / 330ml"
  },
  {
    id: 4,
    name: "MANGO FIZZ",
    liquid: 0xF4AA2C,
    cap: 0xE39A22,
    labelInk: 0xE7A229,
    fruit: "Mango Tropical",
    tagline: "Alphonso mango nectar · Island sparkle",
    desc: "Creamy tropical mango aromatics lifted by micro-bubbles. Sweetened exclusively by natural ripeness.",
    calories: "96 kcal / 330ml"
  },
  {
    id: 5,
    name: "RASPBERRY",
    liquid: 0xD6436A,
    cap: 0xC93A5C,
    labelInk: 0xC93A5C,
    fruit: "Frambuesa Silvestre",
    tagline: "Mountain forest berries · Tart crisp fizz",
    desc: "Crushed wild raspberries with pure mountain sparkle. Electric berry aroma with zero artificial flavors.",
    calories: "86 kcal / 330ml"
  },
  {
    id: 6,
    name: "GUAVA FIZZ",
    liquid: 0xEF7464,
    cap: 0xE2665E,
    labelInk: 0xE2665E,
    fruit: "Guayaba Rosa",
    tagline: "Exotic guava nectar · Tropical botanical",
    desc: "Floral pink guava nectar paired with crisp bubbles. A transportive taste of warm summer sun.",
    calories: "90 kcal / 330ml"
  },
  {
    id: 7,
    name: "NECTARINE",
    liquid: 0xEA5A30,
    cap: 0xD9502F,
    labelInk: 0xD9502F,
    fruit: "Nectarina de Verano",
    tagline: "Sun-ripened nectarine · Refreshing bite",
    desc: "Crisp stone fruit nectar balanced with lively bubbles. Pure summer in a crystal glass bottle.",
    calories: "91 kcal / 330ml"
  }
];

export default function ProductShowcase({ embedMode = false }: { embedMode?: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"carousel" | "story" | "lineup">("carousel");
  const [autoRotate, setAutoRotate] = useState(true);

  // References to communicate with Three.js animation loop
  const sceneState = useRef({
    currentIdx: 0,
    targetIdx: 0,
    activeTab: "carousel" as "carousel" | "story" | "lineup",
    bottleRotY: 0,
    targetRotY: 0,
    bottleRotX: 0,
    targetRotX: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragStartRotY: 0,
    dragStartRotX: 0,
  });

  const activeFlavour = FLAVOURS[currentIdx];

  const handleNext = () => {
    const next = (currentIdx + 1) % FLAVOURS.length;
    setCurrentIdx(next);
    sceneState.current.targetIdx = next;
  };

  const handlePrev = () => {
    const prev = (currentIdx - 1 + FLAVOURS.length) % FLAVOURS.length;
    setCurrentIdx(prev);
    sceneState.current.targetIdx = prev;
  };

  const selectFlavour = (idx: number) => {
    setCurrentIdx(idx);
    sceneState.current.targetIdx = idx;
  };

  useEffect(() => {
    sceneState.current.currentIdx = currentIdx;
    sceneState.current.activeTab = activeTab;
    if (activeTab === "story") {
      // Rotate to show back label
      sceneState.current.targetRotY = Math.PI;
    } else if (activeTab === "carousel") {
      sceneState.current.targetRotY = 0;
    }
  }, [currentIdx, activeTab]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- 1. Scene & Camera ---
    const scene = new THREE.Scene();

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 550;
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 50);
    camera.position.set(0, 0, 8.5);

    // --- 2. WebGL Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // --- 3. Studio Lighting ---
    const ambientLight = new THREE.AmbientLight(0xfff3ec, 0.9);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight1.position.set(-3, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffecd8, 1.2);
    dirLight2.position.set(4, 2, 4);
    scene.add(dirLight2);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(0, -3, -4);
    scene.add(rimLight);

    // --- 4. Bottle Geometry Construction ---
    // Catmull-Rom profile for authentic soda glass bottle
    const glassProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.40, 0),
      new THREE.Vector2(0.485, 0.022),
      new THREE.Vector2(0.515, 0.085),
      new THREE.Vector2(0.52, 0.16),
      new THREE.Vector2(0.52, 1.08),
      new THREE.Vector2(0.524, 1.2),
      new THREE.Vector2(0.517, 1.33),
      new THREE.Vector2(0.47, 1.5),
      new THREE.Vector2(0.385, 1.69),
      new THREE.Vector2(0.295, 1.86),
      new THREE.Vector2(0.24, 2.0),
      new THREE.Vector2(0.217, 2.12),
      new THREE.Vector2(0.21, 2.21),
      new THREE.Vector2(0.226, 2.245),
      new THREE.Vector2(0.229, 2.31),
      new THREE.Vector2(0.214, 2.34),
      new THREE.Vector2(0.18, 2.345)
    ];
    const glassSpline = new THREE.SplineCurve(glassProfile);
    const smoothGlass = glassSpline.getPoints(90);
    const glassGeo = new THREE.LatheGeometry(smoothGlass, 48);
    glassGeo.translate(0, -1.17, 0);

    // Liquid geometry
    const liquidProfile = [
      new THREE.Vector2(0, 0.06),
      new THREE.Vector2(0.38, 0.06),
      new THREE.Vector2(0.465, 0.09),
      new THREE.Vector2(0.49, 0.16),
      new THREE.Vector2(0.49, 1.08),
      new THREE.Vector2(0.493, 1.2),
      new THREE.Vector2(0.487, 1.33),
      new THREE.Vector2(0.443, 1.5),
      new THREE.Vector2(0.36, 1.69),
      new THREE.Vector2(0.272, 1.86),
      new THREE.Vector2(0.214, 2.0),
      new THREE.Vector2(0.196, 2.12),
      new THREE.Vector2(0.19, 2.22),
      new THREE.Vector2(0, 2.22)
    ];
    const liquidSpline = new THREE.SplineCurve(liquidProfile);
    const smoothLiquid = liquidSpline.getPoints(70);
    const liquidGeo = new THREE.LatheGeometry(smoothLiquid, 48);
    liquidGeo.translate(0, -1.17, 0);

    // Crown Cap geometry
    const capProfile = [
      new THREE.Vector2(0, 2.425),
      new THREE.Vector2(0.17, 2.425),
      new THREE.Vector2(0.222, 2.415),
      new THREE.Vector2(0.244, 2.39),
      new THREE.Vector2(0.252, 2.36),
      new THREE.Vector2(0.254, 2.3),
      new THREE.Vector2(0.246, 2.285)
    ];
    const capGeo = new THREE.LatheGeometry(capProfile, 36);
    capGeo.translate(0, -1.17, 0);

    // Labels geometry
    const frontLabelGeo = new THREE.CylinderGeometry(0.525, 0.525, 0.92, 48, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
    frontLabelGeo.translate(0, -0.15, 0);

    const backLabelGeo = new THREE.CylinderGeometry(0.525, 0.525, 0.88, 48, 1, true, Math.PI - 1.15, 2.3);
    backLabelGeo.translate(0, -0.16, 0);

    // --- 5. Generate Textures for Front & Back Labels ---
    // Helper to generate rich back label canvas
    const createBackLabelTexture = (flavour: Flavour) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 700;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(canvas);

      // Cream background banner
      ctx.fillStyle = "#FFF3EC";
      ctx.roundRect(40, 20, 944, 660, 30);
      ctx.fill();

      // Brand Title
      ctx.fillStyle = `#${flavour.labelInk.toString(16).padStart(6, "0")}`;
      ctx.font = "italic 900 86px 'Barlow Condensed', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SUNFIZZ™", 512, 110);

      ctx.font = "italic 800 28px 'Barlow Condensed', sans-serif";
      ctx.fillStyle = "#4A1E17";
      ctx.fillText("SPARKLING REAL FRUIT SODA", 512, 150);

      // Divider
      ctx.strokeStyle = "rgba(74, 30, 23, 0.2)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(120, 175);
      ctx.lineTo(904, 175);
      ctx.stroke();

      // Row 1: REAL FRUIT
      ctx.textAlign = "left";
      ctx.fillStyle = "#E25B45";
      ctx.font = "italic 900 36px 'Barlow Condensed', sans-serif";
      ctx.fillText("01 · REAL FRUIT", 140, 235);
      ctx.fillStyle = "#4A1E17";
      ctx.font = "500 24px 'Manrope', sans-serif";
      ctx.fillText("18% pure fruit juice, never from concentrate.", 140, 275);
      ctx.fillText("Cold-pressed fruit nectar with zero artificial syrup.", 140, 310);

      // Row 2: LIGHT FIZZ
      ctx.fillStyle = "#E25B45";
      ctx.font = "italic 900 36px 'Barlow Condensed', sans-serif";
      ctx.fillText("02 · LIGHT FIZZ", 140, 385);
      ctx.fillStyle = "#4A1E17";
      ctx.font = "500 24px 'Manrope', sans-serif";
      ctx.fillText("Micro-bubbles engineered for delicate natural sparkle.", 140, 425);
      ctx.fillText("Gentle effervescence that elevates the authentic taste.", 140, 460);

      // Row 3: NO ADDED SUGAR
      ctx.fillStyle = "#E25B45";
      ctx.font = "italic 900 36px 'Barlow Condensed', sans-serif";
      ctx.fillText("03 · NO ADDED SUGAR", 140, 535);
      ctx.fillStyle = "#4A1E17";
      ctx.font = "500 24px 'Manrope', sans-serif";
      ctx.fillText("4.2g natural sugar per 100ml directly from fruit.", 140, 575);
      ctx.fillText("Zero cane sugar, zero aspartame, non-GMO verified.", 140, 610);

      // Footer
      ctx.textAlign = "center";
      ctx.fillStyle = "#737B86";
      ctx.font = "600 20px 'Manrope', sans-serif";
      ctx.fillText("330 ml · 92 kcal · Best served ice cold", 512, 655);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // Helper for fallback front label canvas
    const createFrontLabelFallback = (flavour: Flavour) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(canvas);

      // Cream brush-edged banner
      ctx.fillStyle = "#FFF3EC";
      ctx.beginPath();
      ctx.roundRect(80, 50, 864, 412, 40);
      ctx.fill();

      // Big Sunfizz Wordmark
      ctx.fillStyle = `#${flavour.labelInk.toString(16).padStart(6, "0")}`;
      ctx.font = "italic 900 140px 'Barlow Condensed', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SUNFIZZ", 512, 240);

      // Flavour Title
      ctx.fillStyle = "#4A1E17";
      ctx.font = "italic 800 48px 'Barlow Condensed', sans-serif";
      ctx.fillText(flavour.name, 512, 330);

      ctx.font = "700 24px 'Manrope', sans-serif";
      ctx.fillStyle = "#E25B45";
      ctx.fillText("SPARKLING REAL FRUIT SODA", 512, 390);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // --- 6. Load Label Sheet Texture ---
    const frontTextures: THREE.Texture[] = FLAVOURS.map((f) => createFrontLabelFallback(f));
    const backTextures: THREE.Texture[] = FLAVOURS.map((f) => createBackLabelTexture(f));

    const sheetImg = new Image();
    sheetImg.crossOrigin = "anonymous";
    sheetImg.src = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_070622_93733524-ae88-4030-bcf5-052bfac8f786.png&w=2048&q=90";
    sheetImg.onload = () => {
      for (let i = 0; i < 8; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cellCanvas = document.createElement("canvas");
        cellCanvas.width = 1024;
        cellCanvas.height = 512;
        const cCtx = cellCanvas.getContext("2d");
        if (cCtx) {
          cCtx.drawImage(sheetImg, col * 1024, row * 512, 1024, 512, 0, 0, 1024, 512);
          const t = new THREE.CanvasTexture(cellCanvas);
          t.colorSpace = THREE.SRGBColorSpace;
          frontTextures[i] = t;

          // Update bottle instance if created
          if (bottleInstances[i]) {
            bottleInstances[i].frontMesh.material.map = t;
            bottleInstances[i].frontMesh.material.needsUpdate = true;
          }
        }
      }
    };

    // --- 7. Bottle Construction Factory ---
    const bottleInstances: {
      group: THREE.Group;
      liquidMesh: THREE.Mesh<any, THREE.MeshPhysicalMaterial>;
      capMesh: THREE.Mesh<any, THREE.MeshStandardMaterial>;
      frontMesh: THREE.Mesh<any, THREE.MeshStandardMaterial>;
      backMesh: THREE.Mesh<any, THREE.MeshStandardMaterial>;
    }[] = [];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    FLAVOURS.forEach((flavour, i) => {
      const bGroup = new THREE.Group();

      // Glass Material with real refraction
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.04,
        transmission: 0.92,
        transparent: true,
        opacity: 0.88,
        ior: 1.5,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 0.9
      });
      const glassMesh = new THREE.Mesh(glassGeo, glassMat);
      bGroup.add(glassMesh);

      // Liquid Material
      const liquidMat = new THREE.MeshPhysicalMaterial({
        color: flavour.liquid,
        roughness: 0.22,
        emissive: flavour.liquid,
        emissiveIntensity: 0.2,
        clearcoat: 0.7
      });
      const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
      bGroup.add(liquidMesh);

      // Crown Cap Material
      const capMat = new THREE.MeshStandardMaterial({
        color: flavour.cap,
        metalness: 0.65,
        roughness: 0.28
      });
      const capMesh = new THREE.Mesh(capGeo, capMat);
      bGroup.add(capMesh);

      // Front Label
      const frontMat = new THREE.MeshPhysicalMaterial({
        map: frontTextures[i],
        transparent: true,
        alphaTest: 0.15,
        roughness: 0.5,
        clearcoat: 0.25,
        side: THREE.DoubleSide
      });
      const frontMesh = new THREE.Mesh(frontLabelGeo, frontMat);
      bGroup.add(frontMesh);

      // Back Label
      const backMat = new THREE.MeshPhysicalMaterial({
        map: backTextures[i],
        transparent: true,
        alphaTest: 0.15,
        roughness: 0.55,
        clearcoat: 0.2,
        side: THREE.DoubleSide
      });
      const backMesh = new THREE.Mesh(backLabelGeo, backMat);
      bGroup.add(backMesh);

      rootGroup.add(bGroup);

      bottleInstances.push({
        group: bGroup,
        liquidMesh,
        capMesh,
        frontMesh,
        backMesh
      });
    });

    // --- 8. Glowing Pedestal Disc ---
    const torusGeo = new THREE.TorusGeometry(1.0, 0.015, 16, 64);
    const torusMat = new THREE.MeshBasicMaterial({ color: FLAVOURS[0].cap });
    const torusRing = new THREE.Mesh(torusGeo, torusMat);
    torusRing.rotation.x = Math.PI / 2;
    torusRing.position.y = -1.25;
    scene.add(torusRing);

    // Subtle glow disc
    const discGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.04, 32);
    const discMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.25,
      roughness: 0.1
    });
    const discMesh = new THREE.Mesh(discGeo, discMat);
    discMesh.position.y = -1.27;
    scene.add(discMesh);

    // --- 9. Mouse / Touch Drag Interaction ---
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      sceneState.current.isDragging = true;
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      sceneState.current.dragStartX = clientX;
      sceneState.current.dragStartY = clientY;
      sceneState.current.dragStartRotY = sceneState.current.targetRotY;
      sceneState.current.dragStartRotX = sceneState.current.targetRotX;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!sceneState.current.isDragging) return;
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - sceneState.current.dragStartX;
      const deltaY = clientY - sceneState.current.dragStartY;

      sceneState.current.targetRotY = sceneState.current.dragStartRotY + deltaX * 0.015;
      sceneState.current.targetRotX = Math.max(-0.4, Math.min(0.4, sceneState.current.dragStartRotX + deltaY * 0.008));
    };

    const handlePointerUp = () => {
      sceneState.current.isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);

    domElement.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("touchend", handlePointerUp);

    // --- 10. Animation & Render Loop ---
    let reqId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const activeIdx = sceneState.current.currentIdx;
      const mode = sceneState.current.activeTab;

      // Update pedestal ring color
      const targetColor = new THREE.Color(FLAVOURS[activeIdx].cap);
      torusMat.color.lerp(targetColor, 0.1);

      // Smooth rotation spring physics
      sceneState.current.bottleRotY += (sceneState.current.targetRotY - sceneState.current.bottleRotY) * 0.1;
      sceneState.current.bottleRotX += (sceneState.current.targetRotX - sceneState.current.bottleRotX) * 0.1;

      // Auto subtle floating bob
      const idleBob = Math.sin(elapsed * 1.5) * 0.04;

      bottleInstances.forEach((instance, i) => {
        const bottle = instance.group;

        if (mode === "lineup") {
          // Lineup Mode: all 8 bottles in staggered perspective
          const spacing = 1.35;
          const targetX = (i - 3.5) * spacing;
          bottle.visible = true;
          bottle.position.x += (targetX - bottle.position.x) * 0.1;
          bottle.position.y += (-0.1 + Math.sin(elapsed * 1.2 + i) * 0.02 - bottle.position.y) * 0.1;
          bottle.position.z += (-Math.abs(i - 3.5) * 0.35 - bottle.position.z) * 0.1;
          bottle.scale.setScalar(0.72);
          bottle.rotation.y = -0.15 + (i - 3.5) * 0.05;
          bottle.rotation.x = 0;
          torusRing.visible = false;
          discMesh.visible = false;
        } else {
          // Carousel or Story Mode
          torusRing.visible = true;
          discMesh.visible = true;

          const diff = (i - activeIdx + 8) % 8;
          let offset = diff;
          if (offset > 4) offset -= 8;

          if (offset === 0) {
            // Active Center Bottle
            bottle.visible = true;
            bottle.position.x += (0 - bottle.position.x) * 0.12;
            bottle.position.y += (idleBob - bottle.position.y) * 0.12;
            bottle.position.z += (0.4 - bottle.position.z) * 0.12;
            bottle.scale.setScalar(1.0);

            bottle.rotation.y = sceneState.current.bottleRotY + (autoRotate && !sceneState.current.isDragging ? Math.sin(elapsed * 0.8) * 0.15 : 0);
            bottle.rotation.x = sceneState.current.bottleRotX;
            bottle.rotation.z = Math.sin(elapsed * 1.1) * 0.015;
          } else if (Math.abs(offset) === 1) {
            // Adjacent Bottles
            bottle.visible = true;
            const targetX = offset * 2.8;
            bottle.position.x += (targetX - bottle.position.x) * 0.1;
            bottle.position.y += (-0.2 - bottle.position.y) * 0.1;
            bottle.position.z += (-1.8 - bottle.position.z) * 0.1;
            bottle.scale.setScalar(0.75);
            bottle.rotation.y = -offset * 0.35;
            bottle.rotation.x = 0;
            bottle.rotation.z = offset * 0.1;
          } else {
            // Far off-screen bottles
            bottle.visible = false;
          }
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // --- 11. Responsive Resize Observer ---
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener("resize", handleResize);
      domElement.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);
      domElement.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);

      renderer.dispose();
      glassGeo.dispose();
      liquidGeo.dispose();
      capGeo.dispose();
      frontLabelGeo.dispose();
      backLabelGeo.dispose();
      torusGeo.dispose();
      discGeo.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const showcaseContent = (
    <div className={embedMode ? "w-full" : "max-w-[1520px] mx-auto"}>
        
        {/* Encabezado Superior */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 pb-6 border-b border-[#E8E2D8]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E25B45] animate-pulse"></span>
              <span className="text-xs font-onest font-semibold uppercase tracking-[0.2em] text-neutral-600">
                PROYECTO DE DEMOSTRACIÓN
              </span>
            </div>
            <h2 className="font-onest text-3xl sm:text-4xl lg:text-5xl text-black font-extrabold tracking-tight">
              Tu productos se pueden ver así
            </h2>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex w-full md:w-auto items-center gap-1 sm:gap-2 p-1.5 rounded-full bg-white border border-[#E8E2D8] shadow-sm self-start md:self-auto">
            <button
              onClick={() => setActiveTab("carousel")}
              className={`inline-flex flex-1 md:flex-none items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-full text-[10px] sm:text-xs font-onest font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "carousel"
                  ? "bg-[#4A1E17] text-white shadow-sm"
                  : "text-neutral-600 hover:text-black"
              }`}
            >
              <Rotate3D className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="sm:hidden">Carrusel</span>
              <span className="hidden sm:inline">Carrusel 3D</span>
            </button>

            <button
              onClick={() => setActiveTab("story")}
              className={`inline-flex flex-1 md:flex-none items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-full text-[10px] sm:text-xs font-onest font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "story"
                  ? "bg-[#4A1E17] text-white shadow-sm"
                  : "text-neutral-600 hover:text-black"
              }`}
            >
              <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="sm:hidden">Historia</span>
              <span className="hidden sm:inline">Etiqueta &amp; Historia</span>
            </button>

            <button
              onClick={() => setActiveTab("lineup")}
              className={`inline-flex flex-1 md:flex-none items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-full text-[10px] sm:text-xs font-onest font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "lineup"
                  ? "bg-[#4A1E17] text-white shadow-sm"
                  : "text-neutral-600 hover:text-black"
              }`}
            >
              <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="sm:hidden">Colección</span>
              <span className="hidden sm:inline">Colección (8 Sabores)</span>
            </button>
          </div>
        </div>

        {/* 3D WebGL Canvas Stage Container */}
        <div 
          className="relative w-full rounded-3xl overflow-hidden border border-[#E8E2D8] shadow-2xl transition-all duration-700 min-h-[460px] sm:min-h-[560px] h-[clamp(460px,62vh,720px)] sm:h-[clamp(560px,72vh,720px)]"
          style={{
            background: "radial-gradient(circle at 50% 45%, #FFF0E6 0%, #FCD9C8 55%, #F5B39A 100%)",
          }}
        >
          {/* Three.js Canvas Mount */}
          <div 
            ref={mountRef} 
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing select-none"
          />

          {/* Top Floating Badge & Brand */}
          <div className="absolute top-6 left-6 sm:top-8 sm:left-10 z-10 pointer-events-none">
            <span className="font-michroma text-xl sm:text-2xl font-black tracking-tight text-[#4A1E17]">
              SUNFIZZ<span className="text-xs align-super ml-0.5 text-[#E25B45]">™</span>
            </span>
            <p className="text-xs font-onest text-[#4A1E17]/80 mt-1 uppercase tracking-wider font-semibold">
              Real Fruit Soda &bull; Crystal Glass Edition
            </p>
          </div>

          {/* Flavour Title Banner */}
          <div className="absolute top-16 sm:top-20 left-6 sm:left-10 z-10 pointer-events-none">
            <h3 
              className="font-michroma text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#4A1E17] transition-all duration-300 drop-shadow-sm"
              style={{
                textShadow: "0 2px 14px rgba(74, 30, 23, 0.12)"
              }}
            >
              {activeFlavour.name}
            </h3>
            <p className="text-sm sm:text-base font-onest text-[#4A1E17]/90 max-w-md mt-2 font-medium">
              {activeFlavour.tagline}
            </p>
          </div>

          {/* Interactive Navigation Chevrons */}
          {activeTab !== "lineup" && (
            <div className="absolute inset-y-0 inset-x-4 sm:inset-x-8 flex items-center justify-between pointer-events-none z-10">
              <button
                onClick={handlePrev}
                aria-label="Sabor anterior"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/80 hover:bg-white text-[#4A1E17] border border-white/60 shadow-lg backdrop-blur-md flex items-center justify-center pointer-events-auto transform hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
              </button>

              <button
                onClick={handleNext}
                aria-label="Siguiente sabor"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/80 hover:bg-white text-[#4A1E17] border border-white/60 shadow-lg backdrop-blur-md flex items-center justify-center pointer-events-auto transform hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="w-6 h-6 stroke-[2.5]" />
              </button>
            </div>
          )}

          {/* Flavour Details Card Overlay (Right Side on Desktop) */}
          <div className="hidden lg:block absolute bottom-8 right-8 z-10 max-w-xs p-5 rounded-2xl bg-white/85 backdrop-blur-md border border-white/80 shadow-xl pointer-events-auto">
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <span className="text-xs uppercase font-onest font-bold tracking-widest text-[#E25B45]">
                {activeFlavour.fruit}
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#4A1E17]/10 text-[#4A1E17]">
                {activeFlavour.calories}
              </span>
            </div>
            <p className="text-xs text-[#4A1E17] font-onest mt-3 leading-relaxed">
              {activeFlavour.desc}
            </p>
            <div className="mt-3 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] font-semibold text-neutral-600">
              <span>Arrastra con el mouse para girar</span>
              <Rotate3D className="w-3.5 h-3.5 text-[#E25B45]" />
            </div>
          </div>

          {/* Bottom Flavour Selector Bar */}
          <div className="absolute bottom-4 sm:bottom-5 inset-x-4 sm:inset-x-10 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
            
            {/* 8 Flavour Selector Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full no-scrollbar">
              {FLAVOURS.map((f, idx) => {
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={f.id}
                    onClick={() => selectFlavour(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-onest font-bold transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-[#4A1E17] text-white shadow-md scale-105"
                        : "bg-white/70 hover:bg-white text-[#4A1E17] border border-white/80"
                    }`}
                  >
                    {f.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            {/* Drag instruction reminder */}
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-sm text-[11px] font-onest font-medium text-[#4A1E17]">
              <Sparkles className="w-3.5 h-3.5 text-[#E25B45]" />
              <span>Tres.js 3D Real-Time &bull; Arrastra para girar en 360°</span>
            </div>

          </div>

        </div>

      </div>
  );

  if (embedMode) {
    return showcaseContent;
  }

  return (
    <section 
      id="escaparate-ia" 
      className="relative bg-gradient-to-b from-[#FFFDFB] via-[#FFF5ED] to-[#FFFDFB] border-t border-[#E8E2D8] py-20 lg:py-28 px-6 lg:px-12 z-20 overflow-hidden"
    >
      {showcaseContent}
    </section>
  );
}
