"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function ScrollDrivenAssembly() {
  const story = useRef<THREE.Group>(null);
  const turbine = useRef<THREE.Group>(null);
  const gear = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame((state, delta) => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);

    if (story.current) {
      story.current.rotation.y = THREE.MathUtils.damp(story.current.rotation.y, progress * Math.PI * 1.5, 4, delta);
      story.current.rotation.x = THREE.MathUtils.damp(story.current.rotation.x, Math.sin(progress * Math.PI * 2) * 0.12, 4, delta);
      story.current.position.y = THREE.MathUtils.damp(story.current.position.y, (progress - 0.5) * 0.9, 4, delta);
    }

    const turbinePhase = 1 - THREE.MathUtils.smoothstep(progress, 0.18, 0.42);
    const gearPhase = THREE.MathUtils.smoothstep(progress, 0.28, 0.52) * (1 - THREE.MathUtils.smoothstep(progress, 0.62, 0.82));
    const orbitPhase = THREE.MathUtils.smoothstep(progress, 0.68, 0.94);

    if (turbine.current) {
      turbine.current.scale.setScalar(THREE.MathUtils.damp(turbine.current.scale.x, 0.72 + turbinePhase * 0.48, 4, delta));
      turbine.current.rotation.z += delta * (0.45 + turbinePhase * 1.8);
      turbine.current.position.x = THREE.MathUtils.damp(turbine.current.position.x, -1.05 + progress * 0.6, 3, delta);
    }
    if (gear.current) {
      gear.current.scale.setScalar(THREE.MathUtils.damp(gear.current.scale.x, 0.55 + gearPhase * 0.75, 4, delta));
      gear.current.rotation.z += delta * (0.35 + gearPhase * 1.25);
      gear.current.position.x = THREE.MathUtils.damp(gear.current.position.x, 1.05 - progress * 0.6, 3, delta);
    }
    if (orbit.current) {
      orbit.current.scale.setScalar(THREE.MathUtils.damp(orbit.current.scale.x, 0.5 + orbitPhase * 0.8, 4, delta));
      orbit.current.rotation.y += delta * (0.25 + orbitPhase * 1.2);
      orbit.current.rotation.z = THREE.MathUtils.damp(orbit.current.rotation.z, progress * Math.PI, 3, delta);
    }

    const targetZ = 7.2 - Math.sin(progress * Math.PI) * 1.2;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3, delta);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, Math.sin(progress * Math.PI * 2) * 0.32, 3, delta);
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={story}>
      <group ref={turbine} position={[-1.05, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.05, 0.12, 16, 64]} />
          <meshStandardMaterial color="#a9c8d8" metalness={0.94} roughness={0.2} />
        </mesh>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} rotation={[0, 0, (i / 12) * Math.PI * 2]} position={[0, 0, 0.04]}>
            <boxGeometry args={[0.16, 0.92, 0.16]} />
            <meshStandardMaterial color={i % 2 ? "#4e9db7" : "#d8e5eb"} metalness={0.9} roughness={0.22} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.32, 0.42, 0.5, 40]} />
          <meshStandardMaterial color="#00c8ee" emissive="#007c9a" emissiveIntensity={1.1} metalness={0.8} roughness={0.18} />
        </mesh>
      </group>

      <group ref={gear} position={[1.05, 0, -0.2]}>
        <mesh>
          <torusGeometry args={[0.92, 0.2, 12, 48]} />
          <meshStandardMaterial color="#7895a5" metalness={0.95} roughness={0.22} />
        </mesh>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} rotation={[0, 0, (i / 12) * Math.PI * 2]} position={[Math.cos((i / 12) * Math.PI * 2), Math.sin((i / 12) * Math.PI * 2), 0]}>
            <boxGeometry args={[0.34, 0.3, 0.22]} />
            <meshStandardMaterial color="#d5e2e9" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.42, 40]} />
          <meshStandardMaterial color="#00c8ee" emissive="#006b86" emissiveIntensity={0.8} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      <group ref={orbit} position={[0, 0, -0.5]}>
        <mesh>
          <icosahedronGeometry args={[0.75, 1]} />
          <meshPhysicalMaterial color="#9db8c8" metalness={0.82} roughness={0.18} wireframe />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[i * 0.9, i * 0.7, i * 0.45]}>
            <torusGeometry args={[1.35 + i * 0.16, 0.012, 8, 96]} />
            <meshBasicMaterial color={i === 1 ? "#00d4ff" : "#4e8aa5"} transparent opacity={0.7} />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00bce8" emissiveIntensity={2} />
        </mesh>
      </group>
    </group>
  );
}

export function ScrollScene() {
  return (
    <div aria-hidden="true" className="asme-scroll-scene pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-35">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        dpr={[1, 1.25]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#eaf8ff" />
        <pointLight position={[-4, -2, 3]} intensity={2.4} color="#00c8ff" />
        <pointLight position={[3, -3, -4]} intensity={1.4} color="#1265a0" />
        <ScrollDrivenAssembly />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
