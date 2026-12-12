"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export const HOTSPOTS = [
  {
    id: "verified",
    position: [-1.45, 0.96, 1.95],
    title: "Verified Kigali Listings",
    detail: "Every villa, apartment & commercial space is physically inspected and verified.",
  },
  {
    id: "design",
    position: [1.05, 2.38, 0.85],
    title: "Luxury Architectural Design",
    detail: "Cantilevered dark concrete volumes, warm glazing, and private infinity terraces.",
  },
  {
    id: "locations",
    position: [1.65, 0.35, 1.75],
    title: "Prime Neighborhoods",
    detail: "Handpicked addresses in Nyarutarama, Kimihurura, Gacuriro, and Remera.",
  },
];

function HotspotAnchor({ spot, hotspotElementsRef }) {
  const anchorRef = useRef(null);
  const projectedPosition = useMemo(() => new THREE.Vector3(), []);
  const { camera, size } = useThree();

  useFrame(() => {
    const anchor = anchorRef.current;
    const element = hotspotElementsRef.current[spot.id];
    if (!anchor || !element) return;

    anchor.getWorldPosition(projectedPosition);
    projectedPosition.project(camera);

    const isInView =
      projectedPosition.z >= -1 &&
      projectedPosition.z <= 1 &&
      Math.abs(projectedPosition.x) <= 1 &&
      Math.abs(projectedPosition.y) <= 1;
    element.style.visibility = isInView ? "visible" : "hidden";

    if (isInView) {
      element.style.left = `${((projectedPosition.x + 1) * size.width) / 2}px`;
      element.style.top = `${((1 - projectedPosition.y) * size.height) / 2}px`;
    }
  });

  return <group ref={anchorRef} position={spot.position} />;
}

function createBrandSignTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Obsidian background
  ctx.fillStyle = "#0B0C0E";
  ctx.fillRect(0, 0, 1024, 512);

  // Gold perimeter hairline
  ctx.strokeStyle = "#F5A623";
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, 988, 476);

  // Rising sun arc behind roof
  const sunGrad = ctx.createRadialGradient(512, 165, 10, 512, 165, 110);
  sunGrad.addColorStop(0, "#FFD166");
  sunGrad.addColorStop(1, "#E09612");
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(512, 175, 72, Math.PI, 0);
  ctx.fill();

  // Sun rays
  ctx.strokeStyle = "#F5A623";
  ctx.lineWidth = 5;
  for (let i = 0; i < 9; i++) {
    const angle = Math.PI + ((i + 0.5) / 9) * Math.PI;
    const r1 = 84;
    const r2 = 112;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(angle) * r1, 175 + Math.sin(angle) * r1);
    ctx.lineTo(512 + Math.cos(angle) * r2, 175 + Math.sin(angle) * r2);
    ctx.stroke();
  }

  // Pitched white roof + chimney
  ctx.fillStyle = "#0B0C0E";
  ctx.beginPath();
  ctx.moveTo(315, 222);
  ctx.lineTo(512, 116);
  ctx.lineTo(709, 222);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 14;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(300, 226);
  ctx.lineTo(512, 112);
  ctx.lineTo(724, 226);
  ctx.stroke();

  // Chimney
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(610, 134, 24, 42);

  // 4-pane window under apex
  ctx.fillStyle = "#F5A623";
  ctx.fillRect(492, 164, 16, 16);
  ctx.fillRect(514, 164, 16, 16);
  ctx.fillRect(492, 186, 16, 16);
  ctx.fillRect(514, 186, 16, 16);

  // Gold swoosh line
  ctx.strokeStyle = "#F5A623";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(280, 250);
  ctx.quadraticCurveTo(512, 226, 744, 248);
  ctx.stroke();

  // Hanging % deal badge on right roof slope
  ctx.save();
  ctx.translate(718, 250);
  ctx.rotate(0.22);
  ctx.fillStyle = "#D93829";
  ctx.beginPath();
  ctx.roundRect(-28, -16, 56, 72, 10);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 36px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("%", 0, 24);
  ctx.restore();

  // Brand title: HomeDeals
  ctx.textBaseline = "alphabetic";
  ctx.font = "700 94px sans-serif";
  ctx.textAlign = "right";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("Home", 506, 366);
  ctx.textAlign = "left";
  ctx.fillStyle = "#F5A623";
  ctx.fillText("Deals", 510, 366);

  // DAILY subtitle with gold side rules
  ctx.fillStyle = "#E5E7EB";
  ctx.font = "600 38px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("D A I L Y", 512, 434);

  ctx.fillStyle = "#F5A623";
  ctx.fillRect(260, 420, 120, 4);
  ctx.fillRect(644, 420, 120, 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export default function VillaModel({ isInteracting, hotspotElementsRef }) {
  const groupRef = useRef(null);
  const waterRef = useRef(null);

  const brandTexture = useMemo(() => createBrandSignTexture(), []);

  useEffect(() => {
    return () => {
      brandTexture.dispose();
    };
  }, [brandTexture]);

  useFrame(({ clock, pointer }, delta) => {
    const grp = groupRef.current;
    if (!grp) return;

    const t = clock.getElapsedTime();

    if (!isInteracting) {
      grp.rotation.y += delta * 0.11;
      const targetTiltX = THREE.MathUtils.clamp(-pointer.y * 0.07, -0.09, 0.09);
      grp.rotation.x = THREE.MathUtils.lerp(grp.rotation.x, targetTiltX, 0.05);
    }

    if (waterRef.current) {
      waterRef.current.material.opacity = 0.78 + Math.sin(t * 1.8) * 0.08;
    }
  });

  const concreteMat = { color: "#181B22", roughness: 0.8, metalness: 0.15 };
  const darkSlateMat = { color: "#111318", roughness: 0.65, metalness: 0.25 };
  const roofMat = { color: "#1E222B", roughness: 0.55, metalness: 0.3 };
  const goldMat = {
    color: "#F5A623",
    emissive: "#E09612",
    emissiveIntensity: 0.35,
    metalness: 0.75,
    roughness: 0.22,
  };
  const warmGlowMat = {
    color: "#F5A623",
    emissive: "#F5A623",
    emissiveIntensity: 1.35,
    roughness: 0.2,
  };
  const glassMat = {
    color: "#1B2432",
    transparent: true,
    opacity: 0.38,
    roughness: 0.08,
    metalness: 0.88,
  };

  return (
    <group ref={groupRef} position={[0, -0.7, 0]} rotation={[0.04, -0.52, 0]}>
      {/* Architectural wireframe ground grid */}
      <gridHelper args={[11, 22, "#F5A623", "#262A34"]} position={[0, -0.26, 0]} />

      {/* Main basalt foundation plinth */}
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.24, 4.6]} />
        <meshStandardMaterial {...darkSlateMat} />
      </mesh>

      {/* Gold architectural base perimeter trim */}
      <mesh position={[0, -0.01, 2.31]}>
        <boxGeometry args={[6.42, 0.025, 0.02]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      <mesh position={[3.21, -0.01, 0]}>
        <boxGeometry args={[0.02, 0.025, 4.62]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Infinity reflection pool at right-front */}
      <mesh ref={waterRef} position={[1.15, -0.01, 1.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 1.65]} />
        <meshStandardMaterial
          color="#0D2230"
          emissive="#10293B"
          emissiveIntensity={0.45}
          metalness={0.88}
          roughness={0.12}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Subtle gold underwater pool rim */}
      <mesh position={[1.15, -0.005, 2.18]}>
        <boxGeometry args={[3.52, 0.02, 0.03]} />
        <meshStandardMaterial {...warmGlowMat} />
      </mesh>

      {/* Floating entrance steps */}
      {[-0.25, 0.05, 0.35].map((zPos, i) => (
        <mesh key={i} position={[-1.45, -0.01 + i * 0.02, 2.1 - i * 0.28]}>
          <boxGeometry args={[1.15, 0.05, 0.24]} />
          <meshStandardMaterial color="#232732" roughness={0.7} />
        </mesh>
      ))}

      {/* Ground floor core walls */}
      <mesh position={[-0.75, 0.72, -0.35]}>
        <boxGeometry args={[3.8, 1.44, 2.5]} />
        <meshStandardMaterial {...concreteMat} />
      </mesh>

      {/* Ground floor glowing interior lounge */}
      <mesh position={[0.45, 0.72, 0.1]}>
        <boxGeometry args={[2.55, 1.24, 1.55]} />
        <meshStandardMaterial {...warmGlowMat} />
      </mesh>

      {/* Ground floor dark glass curtain wall */}
      <mesh position={[0.45, 0.72, 0.9]}>
        <boxGeometry args={[2.6, 1.3, 0.04]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>

      {/* Slim steel window mullions */}
      {[-0.8, 0.05, 0.9, 1.72].map((xPos, i) => (
        <mesh key={i} position={[xPos, 0.72, 0.92]}>
          <boxGeometry args={[0.04, 1.32, 0.05]} />
          <meshStandardMaterial color="#0A0B0E" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Entrance portal pier & HomeDeals Daily 3D architectural sign */}
      <mesh position={[-1.45, 0.72, 1.32]}>
        <boxGeometry args={[1.45, 1.44, 1.05]} />
        <meshStandardMaterial color="#13161C" roughness={0.75} />
      </mesh>

      {/* Brushed gold bezel for brand plaque */}
      <mesh position={[-1.45, 0.84, 1.86]}>
        <boxGeometry args={[1.22, 0.64, 0.04]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Crisp HomeDeals Daily textured architectural sign */}
      <mesh position={[-1.45, 0.84, 1.885]}>
        <planeGeometry args={[1.16, 0.58]} />
        <meshStandardMaterial
          map={brandTexture}
          emissiveMap={brandTexture}
          emissive="#FFFFFF"
          emissiveIntensity={0.45}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* Cantilevered second-floor architectural slab */}
      <mesh position={[0.35, 1.52, 0.15]}>
        <boxGeometry args={[5.55, 0.16, 3.35]} />
        <meshStandardMaterial {...roofMat} />
      </mesh>
      {/* Gold fascia accent on cantilever slab */}
      <mesh position={[0.35, 1.52, 1.83]}>
        <boxGeometry args={[5.57, 0.04, 0.02]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Cantilever support column */}
      <mesh position={[2.8, 0.76, 1.55]}>
        <boxGeometry args={[0.14, 1.52, 0.14]} />
        <meshStandardMaterial color="#101217" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Second floor upper suite volume */}
      <mesh position={[0.55, 2.22, -0.05]}>
        <boxGeometry args={[4.45, 1.24, 2.45]} />
        <meshStandardMaterial {...concreteMat} />
      </mesh>

      {/* Second floor warm glowing panoramic windows */}
      <mesh position={[0.85, 2.22, 0.52]}>
        <boxGeometry args={[3.45, 1.04, 1.3]} />
        <meshStandardMaterial {...warmGlowMat} />
      </mesh>
      <mesh position={[0.85, 2.22, 1.19]}>
        <boxGeometry args={[3.5, 1.08, 0.04]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      {[-0.85, 0.0, 0.85, 1.7, 2.55].map((xPos, i) => (
        <mesh key={i} position={[xPos, 2.22, 1.21]}>
          <boxGeometry args={[0.04, 1.1, 0.05]} />
          <meshStandardMaterial color="#0A0B0E" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Upper terrace glass balustrade */}
      <mesh position={[0.35, 1.78, 1.78]}>
        <boxGeometry args={[5.35, 0.34, 0.03]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>
      <mesh position={[0.35, 1.95, 1.78]}>
        <boxGeometry args={[5.38, 0.025, 0.04]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Minimalist cantilevered flat roof */}
      <mesh position={[0.45, 2.94, 0.1]}>
        <boxGeometry args={[5.75, 0.14, 3.25]} />
        <meshStandardMaterial {...roofMat} />
      </mesh>
      {/* Roof edge gold highlight */}
      <mesh position={[0.45, 2.94, 1.73]}>
        <boxGeometry args={[5.77, 0.035, 0.02]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Rooftop architectural warm skylight strip */}
      <mesh position={[0.55, 3.02, -0.15]}>
        <boxGeometry args={[2.1, 0.04, 0.85]} />
        <meshStandardMaterial {...warmGlowMat} />
      </mesh>

      {/* Warm interior point lights casting subtle golden glow onto pool & deck */}
      <pointLight position={[0.6, 0.9, 1.4]} color="#F5A623" intensity={3.4} distance={7} />
      <pointLight position={[0.9, 2.2, 1.5]} color="#F5A623" intensity={2.8} distance={6.5} />

      {HOTSPOTS.map((spot) => (
        <HotspotAnchor
          key={spot.id}
          spot={spot}
          hotspotElementsRef={hotspotElementsRef}
        />
      ))}
    </group>
  );
}
