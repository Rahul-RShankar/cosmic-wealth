import React, { useMemo, useRef, useLayoutEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Float } from '@react-three/drei';
import * as THREE from 'three';

interface Props {
    netWorthUsd: number;
}

/**
 * LOGIC:
 * 1 unit cube (Level 0) = $100
 * 1 base block (10x10x10 units) = $100,000 (Level 1)
 * 1 mega block (10x10x10 Level 1s) = $100,000,000 (Level 2)
 * 1 cosmic block (10x10x10 Level 2s) = $100,000,000,000 (Level 3 - 100 Billion)
 */

const UNIT_VALUE = 100;
const L1_VALUE = UNIT_VALUE * 1000;      // 100k
const L2_VALUE = L1_VALUE * 1000;        // 100M
const L3_VALUE = L2_VALUE * 1000;        // 100B

const L1_SIZE = 4;
const L2_SIZE = 12;
const L3_SIZE = 40;

const LevelBlocks: React.FC<{
    count: number,
    size: number,
    color: string,
    offset: [number, number, number],
    label: string
}> = ({ count, size, color, offset, label }) => {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const dummy = useMemo(() => new THREE.Object3D(), []);

    useLayoutEffect(() => {
        if (!meshRef.current) return;

        const cols = 10;
        const spacing = size * 1.2;

        for (let i = 0; i < count; i++) {
            const x = (i % cols) * spacing;
            const y = Math.floor(i / (cols * cols)) * spacing;
            const z = (Math.floor(i / cols) % cols) * spacing;

            dummy.position.set(x + offset[0], y + offset[1], z + offset[2]);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        }
        meshRef.current.instanceMatrix.needsUpdate = true;
    }, [count, size, offset, dummy]);

    if (count === 0) return null;

    return (
        <group>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
                    <boxGeometry args={[size, size, size]} />
                    <meshStandardMaterial
                        color={color}
                        metalness={0.8}
                        roughness={0.1}
                        emissive={color}
                        emissiveIntensity={0.2}
                    />
                </instancedMesh>
            </Float>
            <Text
                position={[offset[0], offset[1] + size + 2, offset[2]]}
                fontSize={size * 0.4}
                color="white"
            >
                {label} (x{count})
            </Text>
        </group>
    );
};

export const WealthVisualizer3D: React.FC<Props> = ({ netWorthUsd }) => {
    const breakdown = useMemo(() => {
        let remaining = netWorthUsd;

        let l3_count = Math.floor(remaining / L3_VALUE);
        remaining %= L3_VALUE;

        let l2_count = Math.floor(remaining / L2_VALUE);
        remaining %= L2_VALUE;

        let l1_count = Math.floor(remaining / L1_VALUE);

        // Performance cap for browser safety
        l1_count = Math.min(l1_count, 1000);
        l2_count = Math.min(l2_count, 1000);
        l3_count = Math.min(l3_count, 100);

        return { l3_count, l2_count, l1_count };
    }, [netWorthUsd]);

    const totalCubes = Math.floor(netWorthUsd / UNIT_VALUE);

    return (
        <div className="w-full h-[600px] rounded-3xl overflow-hidden border border-slate-700/50 relative bg-slate-900 shadow-[2xl] group">
            <div className="absolute top-4 left-6 z-10 bg-slate-900/90 backdrop-blur-xl p-6 rounded-22px border border-slate-700 shadow-2xl transition-all group-hover:border-purple-500/50">
                <h3 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-sky-400 mb-2">
                    Wealth Scale
                </h3>
                <p className="text-4xl font-mono font-bold text-white mb-4">
                    {totalCubes.toLocaleString()} Cubes
                </p>
                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-purple-500" />
                        <span className="text-slate-400">Cosmic Block ($100B)</span>
                        <span className="text-white ml-auto">x{breakdown.l3_count}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-sky-500" />
                        <span className="text-slate-400">Mega Block ($100M)</span>
                        <span className="text-white ml-auto">x{breakdown.l2_count}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-emerald-500" />
                        <span className="text-slate-400">Base Block ($100k)</span>
                        <span className="text-white ml-auto">x{breakdown.l1_count}</span>
                    </div>
                </div>
                <p className="mt-4 text-[10px] text-slate-500 uppercase tracking-widest font-bold border-t border-slate-800 pt-4">
                    1 Unit Cube = $100
                </p>
            </div>

            <Canvas shadows dpr={[1, 2]} camera={{ position: [150, 150, 300], fov: 45 }}>
                <color attach="background" args={['#020617']} />
                <fog attach="fog" args={['#020617', 200, 1000]} />

                <OrbitControls enableDamping dampingFactor={0.05} autoRotate autoRotateSpeed={0.5} />

                <ambientLight intensity={0.2} />
                <spotLight position={[200, 400, 200]} angle={0.15} penumbra={1} intensity={2} castShadow />
                <pointLight position={[-100, -100, -100]} intensity={0.5} color="#38bdf8" />

                <LevelBlocks
                    count={breakdown.l3_count}
                    size={L3_SIZE}
                    color="#a855f7"
                    offset={[0, 0, 0]}
                    label="$100B Blocks"
                />

                <LevelBlocks
                    count={breakdown.l2_count}
                    size={L2_SIZE}
                    color="#0ea5e9"
                    offset={[100, 0, 0]}
                    label="$100M Blocks"
                />

                <LevelBlocks
                    count={breakdown.l1_count}
                    size={L1_SIZE}
                    color="#10b981"
                    offset={[200, 0, 0]}
                    label="$100k Blocks"
                />

                <gridHelper args={[2000, 100, '#1e293b', '#020617']} position={[0, -50, 0]} />
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -50.1, 0]} receiveShadow>
                    <planeGeometry args={[2000, 2000]} />
                    <meshStandardMaterial color="#020617" roughness={0.8} />
                </mesh>
            </Canvas>
        </div>
    );
};
