"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FALLBACK_IMG, formatUSD, SUBCAT_LABELS, type Product } from "@/lib/types";

interface Product360ModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenQuickView: (product: Product) => void;
}

function getHighResUrl(url: string): string {
  if (!url || !url.includes("unsplash.com")) return url;
  return url.replace(/w=\d+/, "w=1400").replace(/q=\d+/, "q=90");
}

function createFabricBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const v = (x + y) % 4 === 0 ? 150 : 108;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function createWatchDialTexture(accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const cx = 256;
    const cy = 256;
    const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 240);
    grad.addColorStop(0, "#24211E");
    grad.addColorStop(1, "#0E0D0B");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 250, 0, Math.PI * 2);
    ctx.fill();

    // Índices de horas
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = i % 3 === 0 ? "#D4AF37" : "#E8DFC8";
      ctx.fillRect(-4, -222, 8, i % 3 === 0 ? 34 : 20);
      ctx.restore();
    }

    // Marca AURA
    ctx.fillStyle = "#D4AF37";
    ctx.font = "600 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("AURA", cx, cy - 88);
    ctx.fillStyle = "#A99F92";
    ctx.font = "500 14px sans-serif";
    ctx.fillText("CHRONOGRAPH · SWISS", cx, cy - 64);

    // Sub-esferas cronógrafo
    for (const [sx, sy] of [
      [cx - 82, cy + 16],
      [cx + 82, cy + 16],
      [cx, cy + 92]
    ]) {
      ctx.strokeStyle = "rgba(212,175,55,0.5)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, sy, 38, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Manecillas
    ctx.strokeStyle = "#FBF9F5";
    ctx.lineCap = "round";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - 70, cy - 85);
    ctx.stroke();

    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 110, cy - 110);
    ctx.stroke();

    ctx.strokeStyle = accentHex || "#C4724C";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 35);
    ctx.lineTo(cx + 20, cy - 175);
    ctx.stroke();

    ctx.fillStyle = "#D4AF37";
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  return new THREE.CanvasTexture(canvas);
}

function createPerfumeLabelTexture(name: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#FBF9F5";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "#B38E58";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 464, 464);

    ctx.fillStyle = "#171513";
    ctx.font = "600 58px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("AURA", 256, 175);
    ctx.fillStyle = "#B38E58";
    ctx.font = "600 20px sans-serif";
    ctx.fillText("STUDIO · EXTRAIT DE PARFUM", 256, 218);

    ctx.fillStyle = "#524A42";
    ctx.font = "italic 24px Georgia, serif";
    const shortName = name.length > 26 ? name.slice(0, 26) + "…" : name;
    ctx.fillText(shortName, 256, 310);

    ctx.fillStyle = "#8C8174";
    ctx.font = "500 18px sans-serif";
    ctx.fillText("100 ML · 3.4 FL.OZ.", 256, 420);
  }
  return new THREE.CanvasTexture(canvas);
}

function buildProduct3DMesh(
  subcategory: string,
  colorHex: string,
  productName: string,
  fabricBump: THREE.CanvasTexture
): THREE.Group {
  const group = new THREE.Group();
  const baseColor = new THREE.Color(colorHex || "#C4724C");
  const darkerColor = baseColor.clone().multiplyScalar(0.75);

  const fabricMat = new THREE.MeshStandardMaterial({
    color: baseColor,
    roughness: 0.78,
    metalness: 0.04,
    bumpMap: fabricBump,
    bumpScale: 0.015
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: darkerColor,
    roughness: 0.7,
    metalness: 0.08
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    color: baseColor,
    roughness: 0.42,
    metalness: 0.1,
    bumpMap: fabricBump,
    bumpScale: 0.012
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    roughness: 0.22,
    metalness: 0.92
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x262320,
    roughness: 0.35,
    metalness: 0.85
  });

  if (subcategory === "relojes") {
    // Reloj 3D completo (caja, bisel, cristal, esfera, corona, pulsadores y correa 360°)
    const watchGroup = new THREE.Group();
    const caseMetal = baseColor.getHSL({ h: 0, s: 0, l: 0 }).l < 0.28 ? darkMetalMat : goldMat;

    // Correa en bucle 360°
    const strap = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.19, 20, 64),
      leatherMat
    );
    strap.scale.set(0.62, 1.18, 1.35);
    strap.rotation.y = Math.PI / 2;
    watchGroup.add(strap);

    // Caja principal
    const watchCase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.24, 48),
      caseMetal
    );
    watchCase.rotation.x = Math.PI / 2;
    watchCase.position.set(0, 0, 0.56);
    watchGroup.add(watchCase);

    // Bisel frontal
    const bezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.65, 0.06, 16, 48),
      goldMat
    );
    bezel.position.set(0, 0, 0.67);
    watchGroup.add(bezel);

    // Esfera detallada
    const dialTex = createWatchDialTexture(colorHex);
    const dial = new THREE.Mesh(
      new THREE.CircleGeometry(0.61, 48),
      new THREE.MeshStandardMaterial({ map: dialTex, roughness: 0.35, metalness: 0.2 })
    );
    dial.position.set(0, 0, 0.685);
    watchGroup.add(dial);

    // Cristal zafiro
    const glass = new THREE.Mesh(
      new THREE.CircleGeometry(0.63, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.18,
        roughness: 0.05,
        metalness: 0.1,
        clearcoat: 1
      })
    );
    glass.position.set(0, 0, 0.705);
    watchGroup.add(glass);

    // Corona y pulsadores laterales
    for (const [py, r] of [
      [0, 0.075],
      [0.26, 0.048],
      [-0.26, 0.048]
    ]) {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.14, 16), goldMat);
      crown.rotation.z = Math.PI / 2;
      crown.position.set(0.73, py, 0.56);
      watchGroup.add(crown);
    }

    // Hebilla posterior
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.08), goldMat);
    buckle.position.set(0, 0, -0.6);
    watchGroup.add(buckle);

    group.add(watchGroup);
    return group;
  }

  if (subcategory === "vestidos") {
    // Vestido escultórico 3D con cuerpo entallado, cintura y falda fluida plisada
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -1.25),
      new THREE.Vector2(0.86, -1.25),
      new THREE.Vector2(0.76, -0.75),
      new THREE.Vector2(0.56, -0.25),
      new THREE.Vector2(0.37, 0.22),
      new THREE.Vector2(0.46, 0.62),
      new THREE.Vector2(0.44, 0.96),
      new THREE.Vector2(0.24, 1.04),
      new THREE.Vector2(0.01, 1.02)
    ];
    const dressGeo = new THREE.LatheGeometry(pts, 48);
    // Pliegues orgánicos 360° en la falda
    const pos = dressGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (y < 0.2) {
        const angle = Math.atan2(z, x);
        const wave = 1 + Math.sin(angle * 10) * 0.045 * ((0.2 - y) / 1.45);
        pos.setX(i, x * wave);
        pos.setZ(i, z * wave);
      }
    }
    dressGeo.computeVertexNormals();
    const dress = new THREE.Mesh(dressGeo, fabricMat);
    dress.scale.set(1.05, 1, 0.78);
    group.add(dress);

    // Cinturón fino con hebilla dorada
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.045, 16, 48), trimMat);
    belt.rotation.x = Math.PI / 2;
    belt.scale.set(1.05, 0.78, 1);
    belt.position.y = 0.22;
    group.add(belt);

    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.06), goldMat);
    clasp.position.set(0, 0.22, 0.33);
    group.add(clasp);

    // Tirantes / hombros
    for (const sx of [-0.26, 0.26]) {
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 12, 24, Math.PI), fabricMat);
      strap.position.set(sx, 1.02, 0);
      group.add(strap);
    }

    return group;
  }

  if (subcategory === "trajes" || subcategory === "camisas" || subcategory === "conjuntos") {
    // Saco sastre / Camisa / Pelele 3D volumétrico con torso, mangas, cuello y botones
    const isBlazer = subcategory === "trajes";
    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, isBlazer ? 0.54 : 0.48, 1.42, 32),
      fabricMat
    );
    torso.scale.set(1.08, 1, 0.58);
    group.add(torso);

    // Hombros redondeados
    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.58, 28, 18), fabricMat);
    shoulders.scale.set(1.12, 0.34, 0.58);
    shoulders.position.y = 0.66;
    group.add(shoulders);

    // Cuello
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 14, 32), trimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.79;
    group.add(collar);

    // Mangas izquierda y derecha
    for (const dir of [-1, 1]) {
      const sleeveLen = subcategory === "conjuntos" ? 0.82 : 1.18;
      const sleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.13, sleeveLen, 20),
        fabricMat
      );
      sleeve.position.set(dir * 0.74, 0.18, 0);
      sleeve.rotation.z = dir * 0.24;
      group.add(sleeve);
    }

    // Solapas en blazer o tapeta en camisa
    if (isBlazer) {
      for (const dir of [-1, 1]) {
        const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.68, 0.06), trimMat);
        lapel.position.set(dir * 0.16, 0.38, 0.33);
        lapel.rotation.z = dir * -0.22;
        group.add(lapel);
      }
    }

    // Botones frontales
    for (const by of [0.22, -0.05, -0.32]) {
      const btn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.038, 0.03, 16),
        isBlazer ? goldMat : trimMat
      );
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0, by, 0.34);
      group.add(btn);
    }

    // Piernas cortas para pelele infantil
    if (subcategory === "conjuntos") {
      for (const dir of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.18, 0.45, 20), fabricMat);
        leg.position.set(dir * 0.24, -0.82, 0);
        group.add(leg);
      }
    }

    return group;
  }

  if (subcategory === "pantalones") {
    // Pantalón sastre 3D con cintura y dos piernas moldeadas
    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.56, 0.36, 32), fabricMat);
    waist.scale.set(1.06, 1, 0.62);
    waist.position.y = 0.78;
    group.add(waist);

    const waistband = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 14, 36), trimMat);
    waistband.rotation.x = Math.PI / 2;
    waistband.scale.set(1.06, 0.62, 1);
    waistband.position.y = 0.94;
    group.add(waistband);

    for (const dir of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.19, 1.72, 24), fabricMat);
      leg.scale.set(1, 1, 0.88);
      leg.position.set(dir * 0.27, -0.18, 0);
      leg.rotation.z = dir * -0.03;
      group.add(leg);
    }

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.05), goldMat);
    buckle.position.set(0, 0.94, 0.35);
    group.add(buckle);

    return group;
  }

  if (subcategory === "carteras" || subcategory === "billeteras") {
    const isWallet = subcategory === "billeteras";
    if (isWallet) {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.92, 0.24), leatherMat);
      group.add(body);
      const fold = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.06, 0.26), trimMat);
      fold.position.y = 0.46;
      group.add(fold);
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.02), goldMat);
      badge.position.set(0.36, -0.28, 0.125);
      group.add(badge);
      return group;
    }

    // Cartera Tote estructurada 3D
    const bagBody = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.06, 0.52), leatherMat);
    bagBody.position.y = -0.18;
    group.add(bagBody);

    const flap = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.26, 0.55), trimMat);
    flap.position.y = 0.28;
    group.add(flap);

    for (const dz of [-0.18, 0.18]) {
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 14, 32, Math.PI), leatherMat);
      handle.position.set(0, 0.4, dz);
      group.add(handle);
    }

    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.08), goldMat);
    clasp.position.set(0, 0.24, 0.28);
    group.add(clasp);

    return group;
  }

  if (subcategory === "calzado") {
    // Zapato / Mocasín 3D escultórico
    const shoeGroup = new THREE.Group();
    const sole = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.14, 0.66), darkMetalMat);
    sole.position.set(0, -0.34, 0);
    shoeGroup.add(sole);

    const heel = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.18, 0.64), darkMetalMat);
    heel.position.set(-0.62, -0.44, 0);
    shoeGroup.add(heel);

    const upperRear = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.56, 24), leatherMat);
    upperRear.scale.set(1.25, 1, 0.96);
    upperRear.position.set(-0.46, 0.0, 0);
    shoeGroup.add(upperRear);

    const toeBox = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 20), leatherMat);
    toeBox.scale.set(2.15, 0.85, 0.92);
    toeBox.position.set(0.24, -0.06, 0);
    shoeGroup.add(toeBox);

    const pennyStrap = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.67), trimMat);
    pennyStrap.position.set(0.08, 0.18, 0);
    shoeGroup.add(pennyStrap);

    group.add(shoeGroup);
    return group;
  }

  if (subcategory === "perfumes") {
    // Frasco de perfume 3D con vidrio, esencia interior, etiqueta y tapa dorada
    const bottleGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 1.24, 0.56),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.32,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1
      })
    );
    bottleGlass.position.y = -0.15;
    group.add(bottleGlass);

    const liquid = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 1.0, 0.44),
      new THREE.MeshStandardMaterial({
        color: baseColor,
        roughness: 0.25,
        metalness: 0.15
      })
    );
    liquid.position.y = -0.22;
    group.add(liquid);

    const labelTex = createPerfumeLabelTexture(productName);
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.72),
      new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.6 })
    );
    label.position.set(0, -0.14, 0.285);
    group.add(label);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.22, 24), goldMat);
    neck.position.y = 0.58;
    group.add(neck);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 32), darkMetalMat);
    cap.position.y = 0.86;
    group.add(cap);

    return group;
  }

  // Joyería (collares, pulseras y accesorios metálicos)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.065, 20, 64), goldMat);
  ring.rotation.x = 0.32;
  group.add(ring);

  const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 32), goldMat);
  medallion.rotation.x = Math.PI / 2;
  medallion.position.set(0, -0.78, 0.24);
  group.add(medallion);

  const gem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.12, 0),
    new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.15, metalness: 0.6 })
  );
  gem.position.set(0, -0.78, 0.29);
  group.add(gem);

  return group;
}

export default function Product360Modal({
  product,
  onClose,
  onOpenQuickView
}: Product360ModalProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const [colorIdx, setColorIdx] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");
  const [angleDeg, setAngleDeg] = useState(0);

  useEffect(() => {
    if (!product) return;
    setColorIdx(0);
    setAutoSpin(true);
    setViewMode("3d");
    setAngleDeg(0);
  }, [product]);

  // Escena WebGL Three.js 3D real
  useEffect(() => {
    if (!product || viewMode !== "3d") return;
    const container = mountRef.current;
    if (!container) return;

    const activeColor = product.colors[colorIdx] || product.colors[0];
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 4.1);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Iluminación de estudio de 3 puntos
    scene.add(new THREE.AmbientLight(0xfff8ef, 0.85));

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.0);
    keyLight.position.set(3.5, 5, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdce6f5, 0.9);
    fillLight.position.set(-4, 2, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 1.25);
    rimLight.position.set(0, 3, -4.5);
    scene.add(rimLight);

    // Pedestal circular minimalista
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.48, 0.1, 64),
      new THREE.MeshStandardMaterial({ color: 0x201d19, roughness: 0.45, metalness: 0.35 })
    );
    pedestal.position.y = -1.42;
    scene.add(pedestal);

    const pedestalRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.4, 0.015, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xb38e58, roughness: 0.3, metalness: 0.85 })
    );
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -1.36;
    scene.add(pedestalRing);

    // Modelo 3D volumétrico del producto en su color exacto
    const fabricBump = createFabricBumpTexture();
    const modelGroup = buildProduct3DMesh(
      product.subcategory,
      activeColor?.hex || "#C4724C",
      product.name,
      fabricBump
    );
    scene.add(modelGroup);

    // OrbitControls reales 360° (mouse + touch + zoom)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 6.2;
    controls.autoRotate = autoSpin;
    controls.autoRotateSpeed = 2.4;
    controlsRef.current = controls;

    let rafId = 0;
    let lastReported = -1;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      const az = controls.getAzimuthalAngle();
      const deg = ((Math.round((az * 180) / Math.PI) % 360) + 360) % 360;
      if (deg !== lastReported) {
        lastReported = deg;
        setAngleDeg(deg);
      }
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafId);
      controls.dispose();
      fabricBump.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product, colorIdx, viewMode]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoSpin;
    }
  }, [autoSpin]);

  if (!product) return null;
  const activeColor = product.colors[colorIdx] || product.colors[0];

  function handleZoom(factor: number) {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const dist = cam.position.distanceTo(ctrl.target);
    const nextDist = Math.max(2.1, Math.min(6.2, dist * factor));
    cam.position.setLength(nextDist);
    ctrl.update();
  }

  function handleReset() {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.set(0, 0.45, 4.1);
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  }

  return (
    <>
      <div className="modal-overlay active" onClick={onClose} />
      <div
        className="viewer-360-modal active"
        role="dialog"
        aria-modal="true"
        aria-labelledby="viewer360Title"
      >
        <div className="viewer-360-header">
          <div>
            <span className="viewer-360-badge">
              <i className="fa-solid fa-cube" /> MODELO 3D INTERACTIVO 360° •{" "}
              {(SUBCAT_LABELS[product.subcategory] || product.subcategory).toUpperCase()}
            </span>
            <h2 id="viewer360Title" className="viewer-360-title">
              {product.name}
            </h2>
          </div>
          <div className="viewer-360-mode-tabs">
            <button
              type="button"
              className={`viewer-ctrl-btn ${viewMode === "3d" ? "active" : ""}`}
              onClick={() => setViewMode("3d")}
            >
              <i className="fa-solid fa-cube" /> 3D 360°
            </button>
            <button
              type="button"
              className={`viewer-ctrl-btn ${viewMode === "photo" ? "active" : ""}`}
              onClick={() => setViewMode("photo")}
            >
              <i className="fa-regular fa-image" /> Foto HD
            </button>
            <button
              type="button"
              className="viewer-360-close"
              onClick={onClose}
              aria-label="Cerrar vista previa 360"
            >
              &times;
            </button>
          </div>
        </div>

        <div className="viewer-360-stage">
          {viewMode === "3d" ? (
            <>
              <div className="viewer-360-hud-top">
                <span className="viewer-360-deg">
                  <i className="fa-solid fa-compass" /> {angleDeg}° • {activeColor?.name}
                </span>
                <span className="viewer-360-hint">
                  <i className="fa-solid fa-hand-pointer" /> Arrastrá en cualquier dirección para girar 360° • Rueda para zoom
                </span>
              </div>

              <div ref={mountRef} className="viewer-360-canvas-mount" />

              <div className="viewer-360-controls">
                <div className="viewer-control-group">
                  <button
                    type="button"
                    className={`viewer-ctrl-btn ${autoSpin ? "active" : ""}`}
                    onClick={() => setAutoSpin((s) => !s)}
                  >
                    <i className={`fa-solid ${autoSpin ? "fa-pause" : "fa-play"}`} />
                    <span>{autoSpin ? "Pausar Giro 360°" : "Girar 360°"}</span>
                  </button>
                </div>

                <div className="viewer-control-group">
                  <button
                    type="button"
                    className="viewer-ctrl-btn"
                    onClick={() => handleZoom(1.2)}
                    aria-label="Alejar"
                  >
                    <i className="fa-solid fa-magnifying-glass-minus" />
                  </button>
                  <button
                    type="button"
                    className="viewer-ctrl-btn"
                    onClick={() => handleZoom(0.82)}
                    aria-label="Acercar"
                  >
                    <i className="fa-solid fa-magnifying-glass-plus" />
                  </button>
                  <button type="button" className="viewer-ctrl-btn" onClick={handleReset}>
                    <i className="fa-solid fa-arrows-rotate" /> Reset
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="viewer-360-photo-wrap">
              <img
                src={getHighResUrl(activeColor?.image || product.image)}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
              />
            </div>
          )}
        </div>

        <div className="viewer-360-footer">
          <div className="viewer-360-meta">
            <span className="viewer-360-price">{formatUSD(product.price)}</span>
            <span className="viewer-360-color-label">
              Color 3D: <strong>{activeColor?.name}</strong>
            </span>
            {product.colors.length > 1 && (
              <div className="viewer-360-colors">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`color-option ${idx === colorIdx ? "active" : ""}`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                    aria-label={`Color ${c.name}`}
                    onClick={() => setColorIdx(idx)}
                  />
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onOpenQuickView(product);
            }}
          >
            <i className="fa-solid fa-bag-shopping" /> Elegir Talla &amp; Comprar
          </button>
        </div>
      </div>
    </>
  );
}
