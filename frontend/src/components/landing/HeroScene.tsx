import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Spinning Fan ─── */
function Fan({ position, rotation, size = 0.3, bladeCount = 5 }: {
    position: [number, number, number]
    rotation?: [number, number, number]
    size?: number
    bladeCount?: number
}) {
    const groupRef = useRef<THREE.Group>(null!)
    useFrame((_, delta) => { groupRef.current.rotation.z += delta * 4 })

    const bladeGeo = useMemo(() => {
        const r = size * 0.88
        const w = size * 0.18
        const shape = new THREE.Shape()
        shape.moveTo(size * 0.12, 0)
        shape.quadraticCurveTo(r * 0.4, w * 2, r, w * 0.4)
        shape.lineTo(r * 0.95, -w * 0.1)
        shape.quadraticCurveTo(r * 0.35, -w * 0.3, size * 0.12, 0)
        return new THREE.ShapeGeometry(shape)
    }, [size])

    return (
        <group position={position} rotation={rotation}>
            <group ref={groupRef}>
                {/* Outer ring */}
                <mesh>
                    <torusGeometry args={[size, 0.022, 90, 80]} />
                    <meshBasicMaterial color="#60a5fa" />
                </mesh>
                {/* Curved blades */}
                {Array.from({ length: bladeCount }, (_, i) => (
                    <mesh
                        key={i}
                        geometry={bladeGeo}
                        rotation={[0, 0, (i / bladeCount) * Math.PI * 2]}
                    >
                        <meshStandardMaterial
                            color="#60a5fa"
                            transparent
                            opacity={0.9}
                            side={THREE.DoubleSide}
                        />
                    </mesh>
                ))}
                {/* Center hub */}
                <mesh>
                    <circleGeometry args={[size * 0.15, 60]} />
                    <meshStandardMaterial color="#475569" transparent depthWrite={false} opacity={0.5} side={THREE.DoubleSide} />
                </mesh>
            </group>
        </group>
    )
}

/* ─── PC Rig Tower ─── */
function PCRig({ mouseRef }: { mouseRef: React.RefObject<{ x: number; y: number }> }) {
    const groupRef = useRef<THREE.Group>(null!)
    const caseEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.2, 2.8, 2.8)), [])

    useFrame((_, delta) => {
        if (!mouseRef.current) return
        const targetY = mouseRef.current.x * 3  // horizontal mouse → Y rotation
        const targetX = mouseRef.current.y * -0.5  // vertical mouse → X rotation
        // Smooth lerp toward target
        groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * delta * 2
        groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * delta * 2
    })

    return (
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
            <group ref={groupRef} rotation={[0.1, -0.5, 0]}>

                {/* Case wireframe */}
                <lineSegments geometry={caseEdges}>

                </lineSegments>

                {/* Glass front panel */}
                <mesh position={[0, 0, 1.41]}>
                    <planeGeometry args={[2.2, 2.8]} />
                    <meshStandardMaterial color="#000000" transparent depthWrite={false} opacity={0.7} side={THREE.DoubleSide} />
                </mesh>

                {/* Motherboard */}
                <mesh position={[0.85, 0, -0.35]}>
                    <boxGeometry args={[0.05, 2.4, 2]} />
                    <meshBasicMaterial color="#343434" />
                </mesh>

                {/* CPU */}
                <mesh position={[0.75, 0.6, -0.7]}>
                    <boxGeometry args={[0.1, 0.55, 0.35]} />
                    <meshBasicMaterial color="#c6c6c6ff"/>
                </mesh>

                {/* CPU Heatsink */}
                <mesh position={[0.5, 0.6, -0.7]}>
                    <boxGeometry args={[0.35, 0.9, 0.9]} />
                    <meshBasicMaterial color="#94a3b8" wireframe transparent depthWrite={false} opacity={0.5} />
                </mesh>

                {/* CPU Fan */}
                <Fan position={[0.3, 0.6, -0.7]} rotation={[0, Math.PI / 2, 0]} size={0.4} />

                {/* RAM Sticks */}
                {[0, 0.1, 0.2, 0.3].map((z, i) => (
                    <mesh key={i} position={[0.58, 0.6, z]}>
                        <boxGeometry args={[0.4, 0.95, 0.03]} />
                        <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.3} transparent depthWrite={false} opacity={0.65} />
                    </mesh>
                ))}

                {/* GPU — Bottleneck (Red) */}
                <group position={[0.22, -0.9, -0.4]}>
                    <mesh>
                        <boxGeometry args={[1.2, 0.4, 2]} />
                        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.4} transparent depthWrite={false} opacity={0.65} />
                    </mesh>
                    <Fan position={[-0.15, 0, -0.4]} rotation={[Math.PI / 2, 0, 0]} size={0.28} />
                    <Fan position={[-0.15, 0, 0.4]} rotation={[Math.PI / 2, 0, 0]} size={0.28} />
                </group>

                <group position={[0.22, -0.4, -0.4]}>
                    <mesh>
                        <boxGeometry args={[1.2, 0.4, 2]} />
                        <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={0.4} transparent depthWrite={false} opacity={0.65} />
                    </mesh>
                    <Fan position={[-0.15, 0.1, -0.4]} rotation={[Math.PI / 2, 0, 0]} size={0.28} />
                    <Fan position={[-0.15, 0.1, 0.4]} rotation={[Math.PI / 2, 0, 0]} size={0.28} />
                </group>

                {/* Top */}
                <mesh position={[0, 1.42, 0]}>
                    <boxGeometry args={[2.2, 0.05, 2.8]} />
                    <meshBasicMaterial color="rgba(255, 255, 255, 1)" />
                </mesh>

                {/* Bottom */}
                <mesh position={[-0.1, -1.4, 0]}>
                    <boxGeometry args={[2, 0.01, 2.8]} />
                    <meshBasicMaterial color="rgba(52, 52, 52, 0)" />
                </mesh>
                <mesh position={[0, -1.7, 0]}>
                    <boxGeometry args={[2.2, 0.6, 2.8]} />
                    <meshBasicMaterial color="rgba(255, 255, 255, 1)" />
                </mesh>

                {/* back panel */}
                <mesh position={[1, 0, 0]}>
                    <boxGeometry args={[0.2, 2.8, 2.8]} />
                    <meshBasicMaterial color="rgba(255, 255, 255, 0.99)" />
                </mesh>

                {/* I/O Panel — mounted on back face (z = -1.41) */}
                <group position={[0.5, 0.25, -1.41]}>
                    {/* I/O shield plate */}
                    <mesh>
                        <boxGeometry args={[0.7, 2.2, 0.02]} />
                        <meshBasicMaterial color="#a0a0a0" />
                    </mesh>

                    {/* USB 3.0 ports (blue) — top left */}
                    {[0., -0.2].map((y, i) => (
                        <mesh key={`usb3-${i}`} position={[0.15, y, -0.02]}>
                            <boxGeometry args={[0.08, 0.12, 0.03]} />
                            <meshBasicMaterial color="#2563eb" />
                        </mesh>
                    ))}

                    {/* USB 2.0 ports (white) — below USB 3.0 */}
                    {[0, -0.2].map((y, i) => (
                        <mesh key={`usb2-${i}`} position={[0.02, y, -0.02]}>
                            <boxGeometry args={[0.08, 0.12, 0.03]} />
                            <meshBasicMaterial color="#e2e2e2" />
                        </mesh>
                    ))}

                    {/* HDMI port */}
                    <mesh position={[0.2, 0.7, -0.02]}>
                        <boxGeometry args={[0.08, 0.16, 0.03]} />
                        <meshBasicMaterial color="#1a1a2e" />
                    </mesh>

                    {/* DisplayPort */}
                    <mesh position={[0.2, 0.25, -0.02]}>
                        <boxGeometry args={[0.06, 0.16, 0.03]} />
                        <meshBasicMaterial color="#1a1a2e" />
                    </mesh>

                    {/* Ethernet (RJ45) */}
                    <mesh position={[0.1, -0.7, -0.02]}>
                        <boxGeometry args={[0.14, 0.12, 0.03]} />
                        <meshBasicMaterial color="#f59e0b" />
                    </mesh>

                    {/* Audio jacks — bottom row */}
                    {[-0.15, 0, 0.15].map((x, i) => (
                        <mesh key={`audio-${i}`} position={[x, -0.9, -0.02]}>
                            <boxGeometry args={[0.06, 0.06, 0.03]} />
                            <meshBasicMaterial color={['#22c55e', '#3b82f6', '#ec4899'][i]} />
                        </mesh>
                    ))}
                </group>
                {/* Storage Drive */}
                <mesh position={[0.8, 0.5, 1]}>
                    <boxGeometry args={[0.12, 0.75, 0.5]} />
                    <meshStandardMaterial color="#475569" transparent depthWrite={false} opacity={0.35} />
                </mesh>

                {/* Storage Drive */}
                <mesh position={[0.8, -0.5, 1]}>
                    <boxGeometry args={[0.12, 0.75, 0.5]} />
                    <meshStandardMaterial color="#475569" transparent depthWrite={false} opacity={0.35} />
                </mesh>

                {/* Front Intake Fans */}
                <Fan position={[0, 0.9, 1.4]} size={0.4} />
                <Fan position={[0, -0.4, 1.4]} size={0.4} />
                <Fan position={[-0.5, 0.8, -1.4]} size={0.4} />

                {/* bash support bar */}
                <mesh position={[0.8, -2, 1.2]}>
                    <boxGeometry args={[0.2, 0.2, 0.2]} />
                    <meshBasicMaterial color="#343434" />
                </mesh>

                <mesh position={[-0.8, -2, 1.2]}>
                    <boxGeometry args={[0.2, 0.2, 0.2]} />
                    <meshBasicMaterial color="#343434" />
                </mesh>

                <mesh position={[0.8, -2, -1.2]}>
                    <boxGeometry args={[0.2, 0.2, 0.2]} />
                    <meshBasicMaterial color="#343434" />
                </mesh>

                <mesh position={[-0.8, -2, -1.2]}>
                    <boxGeometry args={[0.2, 0.2, 0.2]} />
                    <meshBasicMaterial color="#343434" />
                </mesh>

            </group>
        </Float>
    )
}

/* ─── 2D Scan Mesh Grid ─── */
function ScanGrid() {
    const gridRef = useRef<THREE.Group>(null!)

    useFrame(({ clock }) => {
        gridRef.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 1.8
    })

    return (
        <group ref={gridRef}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <planeGeometry args={[2.8, 2.2, 14, 10]} />
                <meshStandardMaterial wireframe color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} transparent depthWrite={false} opacity={0.2} />
            </mesh>
            {/* Bright leading edge */}
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
                <planeGeometry args={[2.8, 0.04]} />
                <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={5} transparent depthWrite={false} opacity={0.5} />
            </mesh>
        </group>
    )
}

/* ─── Orbiting Data Particles ─── */
function DataParticles({ count = 80 }) {
    const pointsRef = useRef<THREE.Points>(null!)

    const [positions, speeds] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const spd = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            const r = 2.8 + Math.random() * 1.5
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            pos[i * 3 + 2] = r * Math.cos(phi)
            spd[i] = 0.15 + Math.random() * 0.4
        }
        return [pos, spd]
    }, [count])

    useFrame((_, delta) => {
        const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < count; i++) {
            const x = posAttr.getX(i), z = posAttr.getZ(i)
            const a = speeds[i] * delta
            posAttr.setX(i, x * Math.cos(a) - z * Math.sin(a))
            posAttr.setZ(i, x * Math.sin(a) + z * Math.cos(a))
            const d = Math.sqrt(posAttr.getX(i) ** 2 + posAttr.getY(i) ** 2 + posAttr.getZ(i) ** 2)
            if (d > 1.5) {
                const s = 1 - delta * 0.025
                posAttr.setX(i, posAttr.getX(i) * s)
                posAttr.setY(i, posAttr.getY(i) * s)
                posAttr.setZ(i, posAttr.getZ(i) * s)
            } else {
                const t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1), r = 3.5 + Math.random()
                posAttr.setX(i, r * Math.sin(p) * Math.cos(t))
                posAttr.setY(i, r * Math.sin(p) * Math.sin(t))
                posAttr.setZ(i, r * Math.cos(p))
            }
        }
        posAttr.needsUpdate = true
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>

                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.04} color="#60a5fa" transparent opacity={0.7} sizeAttenuation />
        </points>
    )
}

/* ─── Main Scene Export ─── */
export default function HeroScene() {
    // Normalized mouse position: -1 (left/top) to 1 (right/bottom)
    const mouseRef = useRef({ x: 0, y: 0 })

    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            mouseRef.current.x = (e.clientX / window.innerWidth) * 3 - 1
            mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
        }
        window.addEventListener('mousemove', handleMove)
        return () => window.removeEventListener('mousemove', handleMove)
    }, [])

    return (
        <div className="hero-canvas">
            <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={0.3} />
                <pointLight position={[5, 5, 5]} intensity={0.8} />
                <pointLight position={[-3, -2, 4]} intensity={0.4} color="#3b82f6" />
                <PCRig mouseRef={mouseRef} />
                <ScanGrid />
                <DataParticles />
            </Canvas>
        </div>
    )
}
