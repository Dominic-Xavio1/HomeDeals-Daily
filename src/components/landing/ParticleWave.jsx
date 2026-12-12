"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createParticleSprite() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(255, 255, 255, 0.72)");
    grad.addColorStop(0.65, "rgba(255, 255, 255, 0.18)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function ParticleWave({ scrollProgressRef }) {
  const pointsRef = useRef(null);
  const sprite = useMemo(() => createParticleSprite(), []);

  useEffect(() => {
    return () => {
      sprite.dispose();
    };
  }, [sprite]);

  const { positions, basePositions, colors, count } = useMemo(() => {
    const cols = 52;
    const rows = 34;
    const total = cols * rows;
    const pos = new Float32Array(total * 3);
    const base = new Float32Array(total * 3);
    const col = new Float32Array(total * 3);

    const gold = new THREE.Color("#F5A623");
    const slate = new THREE.Color("#94A3B8");
    const dustWhite = new THREE.Color("#E2E8F0");

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const u = ix / (cols - 1) - 0.5;
        const v = iz / (rows - 1) - 0.5;
        const jitterX = (Math.sin(ix * 12.9898 + iz * 78.233) * 0.5) * 0.28;
        const jitterZ = (Math.cos(ix * 39.346 + iz * 11.135) * 0.5) * 0.28;

        const x = u * 30 + jitterX;
        const z = v * 22 + jitterZ - 1.5;
        const y = -2.25;

        pos[idx * 3] = x;
        pos[idx * 3 + 1] = y;
        pos[idx * 3 + 2] = z;

        base[idx * 3] = x;
        base[idx * 3 + 1] = y;
        base[idx * 3 + 2] = z;

        const selector = (ix * 17 + iz * 31) % 11;
        const chosen =
          selector === 0 || selector === 4
            ? gold
            : selector % 2 === 0
              ? dustWhite
              : slate;

        col[idx * 3] = chosen.r;
        col[idx * 3 + 1] = chosen.g;
        col[idx * 3 + 2] = chosen.b;

        idx++;
      }
    }

    return {
      positions: pos,
      basePositions: base,
      colors: col,
      count: total,
    };
  }, []);

  useFrame(({ clock, pointer }) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const attr = pts.geometry.attributes.position;
    const arr = attr.array;
    const t = clock.getElapsedTime();
    const scrollShift = (scrollProgressRef?.current || 0) * 3.5;

    const targetX = pointer.x * 8;
    const targetZ = -pointer.y * 6;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const bx = basePositions[i3];
      const by = basePositions[i3 + 1];
      const bz = basePositions[i3 + 2];

      const waveA = Math.sin(bx * 0.34 + t * 0.65 + scrollShift) * 0.42;
      const waveB = Math.cos(bz * 0.42 + t * 0.5) * 0.32;

      const dx = bx - targetX;
      const dz = bz - targetZ;
      const distSq = dx * dx + dz * dz;
      const ripple = Math.exp(-distSq * 0.065) * Math.sin(Math.sqrt(distSq) * 1.4 - t * 2.8) * 0.48;

      arr[i3] = bx + pointer.x * 0.25;
      arr[i3 + 1] = by + waveA + waveB + ripple;
      arr[i3 + 2] = bz - pointer.y * 0.18;
    }

    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.19}
        map={sprite}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
