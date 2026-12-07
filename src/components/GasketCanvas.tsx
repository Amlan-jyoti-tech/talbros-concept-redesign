"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function GasketModel() {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 2.25, 0, Math.PI * 2, false);

    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, 1.08, 0, Math.PI * 2, true);
    shape.holes.push(centerHole);

    for (let index = 0; index < 8; index += 1) {
      const angle = (index / 8) * Math.PI * 2;
      const hole = new THREE.Path();
      hole.absarc(
        Math.cos(angle) * 1.82,
        Math.sin(angle) * 1.82,
        0.13,
        0,
        Math.PI * 2,
        true,
      );
      shape.holes.push(hole);
    }

    return new THREE.ExtrudeGeometry(shape, {
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.035,
      bevelThickness: 0.035,
      curveSegments: 64,
      depth: 0.12,
    });
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.12;
  });

  return (
    <Float speed={0.45} floatIntensity={0.06} rotationIntensity={0}>
      <group ref={group} rotation={[0.16, -0.22, 0]}>
        <mesh geometry={geometry} castShadow receiveShadow>
          <meshStandardMaterial
            color="#1c1f23"
            metalness={0.82}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <torusGeometry args={[1.63, 0.018, 8, 128]} />
          <meshStandardMaterial
            color="#F26522"
            emissive="#F26522"
            emissiveIntensity={0.12}
            metalness={0.55}
            roughness={0.36}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function GasketCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(container);

    const updateTabVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    updateTabVisibility();
    document.addEventListener("visibilitychange", updateTabVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateTabVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      role="img"
      aria-label="Slowly rotating procedural gasket ring"
    >
      <Canvas
        className="!absolute inset-0"
        dpr={[1, 1.5]}
        frameloop={inView && tabVisible ? "always" : "never"}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 6], fov: 40 }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <directionalLight
          color="#F26522"
          intensity={0.8}
          position={[-4, -2, 3]}
        />
        <GasketModel />
      </Canvas>
    </div>
  );
}
