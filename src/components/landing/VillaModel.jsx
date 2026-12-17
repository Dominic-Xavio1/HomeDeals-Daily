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
  const texture = new THREE.TextureLoader().load("/logo1.png");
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

  const concreteMat = { color: "#C8BBA3", roughness: 0.72, metalness: 0.08 };
  const darkSlateMat = { color: "#455366", roughness: 0.62, metalness: 0.18 };
  const roofMat = { color: "#9A8665", roughness: 0.58, metalness: 0.12 };
  const goldMat = {
    color: "#F5A623",
    emissive: "#E09612",
    emissiveIntensity: 0.35,
    metalness: 0.75,
    roughness: 0.22,
  };
  const warmGlowMat = {
    color: "#FFD9A0",
    emissive: "#F5A623",
    emissiveIntensity: 0.75,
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
      <gridHelper args={[11, 22, "#F5A623", "#536176"]} position={[0, -0.26, 0]} />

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
          <meshStandardMaterial color="#A99A80" roughness={0.7} />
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
          <meshStandardMaterial color="#344257" metalness={0.75} roughness={0.28} />
        </mesh>
      ))}

      {/* Entrance portal pier & HomeDeals Daily 3D architectural sign */}
      <mesh position={[-1.45, 0.72, 1.32]}>
        <boxGeometry args={[1.45, 1.44, 1.05]} />
        <meshStandardMaterial color="#6F7E8E" roughness={0.75} />
      </mesh>

      {/* Brushed gold bezel for brand plaque */}
      <mesh position={[-1.45, 0.84, 1.86]}>
        <boxGeometry args={[0.66, 0.66, 0.04]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>

      {/* Crisp HomeDeals Daily textured architectural sign */}
      <mesh position={[-1.45, 0.84, 1.885]}>
        <planeGeometry args={[0.58, 0.58]} />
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
          <meshStandardMaterial color="#344257" metalness={0.75} roughness={0.28} />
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
