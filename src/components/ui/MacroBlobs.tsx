import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, Float } from '@react-three/drei'
import * as THREE from 'three'

interface BlobProps {
  color: string
  size: number
  position: [number, number, number]
  name: string
  grams: number
  speed?: number
}

function Blob({ color, size, position, name, grams, speed = 1 }: BlobProps) {
  const mesh = useRef<THREE.Mesh>(null)

  return (
    <Float speed={2 * speed} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={mesh} position={position} scale={[size, size, size]}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.2} 
          metalness={0.1}
          envMapIntensity={1}
        />
        <Html distanceFactor={10} zIndexRange={[100, 0]} className="pointer-events-none">
          <div className="bg-white/90 backdrop-blur-md rounded-xl px-2.5 py-1.5 shadow-sm border border-stone-200 text-sm text-center translate-x-[-50%] translate-y-[50%]">
            <span className="block text-stone-500 font-medium text-xs uppercase tracking-wider">{name}</span>
            <span className="block font-bold text-stone-900">{grams}g</span>
          </div>
        </Html>
      </mesh>
    </Float>
  )
}

export function MacroBlobs({ macros }: { macros: any }) {
  if (!macros) return null
  
  const total = (macros.protein || 0) + (macros.carbs || 0) + (macros.fats || 0) || 1
  const normalizeSize = (val: number) => Math.max(0.7, Math.min(1.8, (val / total) * 3))

  return (
    <div className="w-full h-64 rounded-3xl bg-stone-50 overflow-hidden relative border border-stone-100 shadow-inner">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <directionalLight position={[-10, 10, -5]} intensity={0.5} color="#ececec" />
        
        <Blob 
          name="Protein" 
          grams={macros.protein} 
          color="#22c55e" 
          size={normalizeSize(macros.protein)}
          position={[-1.5, 0.2, 0]}
          speed={1.2}
        />
        <Blob 
          name="Carbs" 
          grams={macros.carbs} 
          color="#f59e0b" 
          size={normalizeSize(macros.carbs)}
          position={[0, -0.6, 0.5]}
          speed={0.8}
        />
        <Blob 
          name="Fats" 
          grams={macros.fats} 
          color="#ef4444" 
          size={normalizeSize(macros.fats)}
          position={[1.5, 0.5, -0.5]}
          speed={1}
        />
      </Canvas>
    </div>
  )
}
