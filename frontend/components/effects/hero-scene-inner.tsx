"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function Turbine() {
  const assembly = useRef<THREE.Group>(null);
  const rotor = useRef<THREE.Group>(null);
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / scrollMax));
    if (assembly.current) {
      assembly.current.rotation.y += delta * 0.12;
      assembly.current.rotation.y += (progress * Math.PI * 2 - assembly.current.rotation.y) * 0.018;
      assembly.current.rotation.x = THREE.MathUtils.lerp(assembly.current.rotation.x, (state.pointer.y * 0.16) + progress * 0.35, 0.04);
      assembly.current.position.y = -progress * 0.65;
      assembly.current.scale.setScalar(1 - progress * 0.16);
    }
    if (rotor.current) rotor.current.rotation.z += delta * (1.1 + progress * 5);
    if (outerRing.current) outerRing.current.rotation.z = -progress * Math.PI * 1.5 + state.clock.elapsedTime * 0.08;
    if (innerRing.current) innerRing.current.rotation.x = progress * Math.PI + state.clock.elapsedTime * 0.12;
  });

  return (
    <group ref={assembly}>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.18}>
        <mesh ref={outerRing}>
          <torusGeometry args={[1.72, 0.045, 12, 96]} />
          <meshStandardMaterial color="#1b9bc1" metalness={0.9} roughness={0.2} emissive="#063b52" emissiveIntensity={0.45} />
        </mesh>
        <mesh ref={innerRing} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.42, 0.025, 10, 96]} />
          <meshStandardMaterial color="#a9c6d2" metalness={0.95} roughness={0.18} />
        </mesh>
        <group ref={rotor}>
          <mesh>
            <torusGeometry args={[1.15, 0.11, 18, 64]} />
            <meshStandardMaterial color="#647b8b" metalness={0.92} roughness={0.2} />
          </mesh>
          {Array.from({ length: 12 }, (_, i) => (
            <group key={i} rotation={[0, 0, (i * Math.PI) / 6]}>
              <mesh position={[0, 0.68, 0]} rotation={[0, 0, -0.22]}>
                <boxGeometry args={[0.17, 0.9, 0.2]} />
                <meshStandardMaterial color={i % 2 ? "#8ba8b8" : "#d2e0e7"} metalness={0.88} roughness={0.22} />
              </mesh>
            </group>
          ))}
          <mesh>
            <cylinderGeometry args={[0.28, 0.42, 0.72, 48]} />
            <meshStandardMaterial color="#b5c5ce" metalness={0.96} roughness={0.16} />
          </mesh>
          <mesh position={[0, 0, 0.4]}>
            <cylinderGeometry args={[0.16, 0.16, 0.22, 32]} />
            <meshStandardMaterial color="#14c8ef" metalness={0.75} roughness={0.16} emissive="#087b9c" emissiveIntensity={0.8} />
          </mesh>
        </group>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]} position={[0, 0, -0.22]}>
            <boxGeometry args={[0.08, 2.75, 0.12]} />
            <meshStandardMaterial color="#405968" metalness={0.85} roughness={0.3} />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export function HeroSceneInner() {
  return (
    <Canvas camera={{ position: [0, 0, 5.3], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#e7f7ff" />
      <pointLight position={[-4, -2, 2]} intensity={2.1} color="#00c8ff" />
      <pointLight position={[2, -4, -3]} intensity={1.2} color="#1766a5" />
      <Turbine />
      <Environment preset="city" />
    </Canvas>
  );
}
