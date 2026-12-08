"use client";

import { Float, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const CAMERA_FOV = 40;
const CAMERA_FRAME_RATIO = 0.96;
const GASKET_BOUNDING_RADIUS =
  Math.hypot(2.25 + 0.035, 0.12 + 0.035) + 0.06;

function createTelemetryGeometry() {
  const vertices: number[] = [];
  const addSegment = (x1: number, y1: number, x2: number, y2: number) => {
    vertices.push(x1, y1, 0, x2, y2, 0);
  };
  const addRing = (radius: number, segmentCount: number) => {
    for (let index = 0; index < segmentCount; index += 1) {
      const startAngle = (index / segmentCount) * Math.PI * 2;
      const endAngle = ((index + 1) / segmentCount) * Math.PI * 2;
      addSegment(
        Math.cos(startAngle) * radius,
        Math.sin(startAngle) * radius,
        Math.cos(endAngle) * radius,
        Math.sin(endAngle) * radius,
      );
    }
  };

  addRing(2.42, 128);
  addRing(2.58, 160);
  for (let index = 0; index < 32; index += 1) {
    const angle = (index / 32) * Math.PI * 2;
    const innerRadius = index % 8 === 0 ? 2.37 : 2.43;
    const outerRadius = index % 8 === 0 ? 2.55 : 2.49;
    addSegment(
      Math.cos(angle) * innerRadius,
      Math.sin(angle) * innerRadius,
      Math.cos(angle) * outerRadius,
      Math.sin(angle) * outerRadius,
    );
  }
  addSegment(-2.45, 0, 2.45, 0);
  addSegment(0, -2.45, 0, 2.45);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3),
  );
  return geometry;
}

function createAccentGeometry() {
  const vertices: number[] = [];
  for (const angle of [Math.PI / 4, (5 * Math.PI) / 4]) {
    vertices.push(
      Math.cos(angle) * 2.42,
      Math.sin(angle) * 2.42,
      0,
      Math.cos(angle) * 2.55,
      Math.sin(angle) * 2.55,
      0,
    );
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(vertices, 3),
  );
  return geometry;
}

function TelemetryBackdrop() {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => createTelemetryGeometry(), []);
  const accentGeometry = useMemo(() => createAccentGeometry(), []);
  const material = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#8A8D8F",
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const accentMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#F47216",
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      accentGeometry.dispose();
      material.dispose();
      accentMaterial.dispose();
    },
    [accentGeometry, accentMaterial, geometry, material],
  );

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.002;
  });

  return (
    <group ref={group} position={[0, 0, -0.45]}>
      <lineSegments geometry={geometry} material={material} renderOrder={-1} />
      <lineSegments
        geometry={accentGeometry}
        material={accentMaterial}
        renderOrder={-1}
      />
    </group>
  );
}

function FitCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const { width, height } = useThree((state) => state.size);

  useLayoutEffect(() => {
    const camera = cameraRef.current;
    if (!camera || !width || !height) return;

    camera.aspect = width / height;
    camera.fov = CAMERA_FOV;
    const verticalHalfAngle = THREE.MathUtils.degToRad(CAMERA_FOV / 2);
    const horizontalHalfAngle = Math.atan(
      Math.tan(verticalHalfAngle) * (width / height),
    );
    const limitingHalfAngle = Math.min(
      verticalHalfAngle,
      horizontalHalfAngle,
    );
    const distance =
      GASKET_BOUNDING_RADIUS /
      (Math.sin(limitingHalfAngle) * CAMERA_FRAME_RATIO);

    camera.position.set(0, 0, distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [height, width]);

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 0, 8]}
      fov={CAMERA_FOV}
    />
  );
}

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
      >
        <FitCamera />
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <directionalLight
          color="#F47216"
          intensity={0.8}
          position={[-4, -2, 3]}
        />
        <TelemetryBackdrop />
        <GasketModel />
      </Canvas>
    </div>
  );
}
