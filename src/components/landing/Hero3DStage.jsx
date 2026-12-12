"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls as ThreeOrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import ParticleWave from "./ParticleWave";
import VillaModel, { HOTSPOTS } from "./VillaModel";

function NativeOrbitControls({ isInteracting, setIsInteracting }) {
  const { camera, gl } = useThree();
  const controls = useMemo(() => {
    const instance = new ThreeOrbitControls(camera, gl.domElement);
    instance.enableDamping = true;
    instance.dampingFactor = 0.07;
    instance.enableZoom = false;
    instance.enablePan = false;
    instance.minPolarAngle = Math.PI / 5;
    instance.maxPolarAngle = Math.PI / 2.18;
    instance.rotateSpeed = 0.55;
    instance.autoRotate = true;
    instance.autoRotateSpeed = 0.35;
    return instance;
  }, [camera, gl.domElement]);

  useEffect(() => {
    const handleStart = () => setIsInteracting(true);
    const handleEnd = () => setIsInteracting(false);
    controls.addEventListener("start", handleStart);
    controls.addEventListener("end", handleEnd);
    return () => {
      controls.removeEventListener("start", handleStart);
      controls.removeEventListener("end", handleEnd);
      controls.dispose();
    };
  }, [controls, setIsInteracting]);

  useFrame((_, delta) => {
    controls.autoRotate = !isInteracting;
    controls.update(delta);
  });

  return null;
}

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export default function Hero3DStage() {
  const containerRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const hotspotElementsRef = useRef({});
  const [isVisible, setIsVisible] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 1;
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / h, 0), 1.5);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] lg:min-h-[540px] select-none"
      onClick={() => setActiveHotspot(null)}
    >
      <WebGLErrorBoundary
        fallback={
          <div className="w-full h-full flex items-center justify-center rounded-2xl bg-[#16181D]/60 border border-white/10">
            <span className="text-xs tracking-[0.2em] uppercase text-white/40">
              3D Showcase Unavailable
            </span>
          </div>
        }
      >
        <Canvas
          dpr={[1, 2]}
          frameloop={isVisible ? "always" : "never"}
          camera={{ position: [5.4, 2.8, 7.2], fov: 40, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onPointerMissed={() => setActiveHotspot(null)}
        >
          <fog attach="fog" args={["#0B0C0E", 10, 26]} />
          <ambientLight intensity={0.48} />
          <directionalLight position={[6, 9, 6]} intensity={1.15} color="#FFF8EB" />
          <directionalLight position={[-6, 4, -4]} intensity={0.45} color="#94A3B8" />
          <spotLight
            position={[0, 8, 4]}
            angle={0.48}
            penumbra={0.8}
            intensity={1.35}
            color="#F5A623"
          />

          <Suspense fallback={null}>
            <ParticleWave scrollProgressRef={scrollProgressRef} />
            <VillaModel
              isInteracting={isInteracting}
              hotspotElementsRef={hotspotElementsRef}
            />
          </Suspense>

          <NativeOrbitControls
            isInteracting={isInteracting}
            setIsInteracting={setIsInteracting}
          />
        </Canvas>
      </WebGLErrorBoundary>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {HOTSPOTS.map((spot) => {
          const isOpen =
            activeHotspot === spot.id || hoveredHotspot === spot.id;
          return (
            <div
              key={spot.id}
              ref={(element) => {
                hotspotElementsRef.current[spot.id] = element;
              }}
              className="absolute z-20"
              style={{
                left: 0,
                top: 0,
                transform: "translate(-50%, -50%)",
                visibility: "hidden",
                pointerEvents: "auto",
              }}
              onMouseEnter={() => {
                setHoveredHotspot(spot.id);
                setIsInteracting(true);
              }}
              onMouseLeave={() => {
                setHoveredHotspot(null);
                setIsInteracting(false);
              }}
            >
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveHotspot((prev) =>
                    prev === spot.id ? null : spot.id
                  );
                }}
                aria-label={spot.title}
                className="group relative flex items-center justify-center w-7 h-7 rounded-full border border-[#F5A623]/70 bg-[#0B0C0E]/90 backdrop-blur-md shadow-[0_0_18px_rgba(245,166,35,0.45)] transition-transform duration-200 hover:scale-110 cursor-pointer"
              >
                <span className="absolute inset-0 rounded-full bg-[#F5A623]/30 animate-ping" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
              </button>

              {isOpen && (
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="absolute left-9 top-1/2 -translate-y-1/2 w-56 p-3.5 rounded-lg bg-[#16181D]/92 backdrop-blur-md border border-[#F5A623]/35 shadow-2xl text-left pointer-events-auto"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] tracking-[0.16em] uppercase font-semibold text-[#F5A623]">
                      {spot.title}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-white/75">
                    {spot.detail}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#16181D]/75 backdrop-blur-md border border-white/10 text-[10px] tracking-[0.16em] uppercase text-white/55">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
        Drag to Orbit · Tap Pins to Explore
      </div>
    </div>
  );
}
