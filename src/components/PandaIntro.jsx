import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'

function Panda() {
 const { scene } = useGLTF(`${import.meta.env.BASE_URL}models/panda.glb`)
  const panda = useRef()

  useFrame((state) => {
    if (!panda.current) return

    panda.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.5) * 0.12

    panda.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.2) * 0.035
  })

  return (
    <group ref={panda}>
      <primitive object={scene} />

      {/* Green neck ribbon */}
      <group position={[0, -0.12, 0.64]}>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.27, 0.045, 16, 64]} />
          <meshStandardMaterial color="#72B957" roughness={0.65} />
        </mesh>

        {/* Left bow loop */}
        <mesh
          position={[-0.14, 0.04, 0.12]}
          scale={[1.2, 0.7, 0.45]}
        >
          <sphereGeometry args={[0.13, 32, 32]} />
          <meshStandardMaterial color="#72B957" roughness={0.6} />
        </mesh>

        {/* Right bow loop */}
        <mesh
          position={[0.14, 0.04, 0.12]}
          scale={[1.2, 0.7, 0.45]}
        >
          <sphereGeometry args={[0.13, 32, 32]} />
          <meshStandardMaterial color="#72B957" roughness={0.6} />
        </mesh>

        {/* Centre knot */}
        <mesh position={[0, 0.04, 0.18]}>
          <sphereGeometry args={[0.065, 24, 24]} />
          <meshStandardMaterial color="#579B43" roughness={0.55} />
        </mesh>
      </group>
    </group>
  )
}

export default function PandaIntro({ onComplete }) {
  const [unlocked, setUnlocked] = useState(false)

  const handlePandaClick = () => {
    if (unlocked) {
      onComplete?.()
    }
  }

  return (
    <div className="welcome-screen">

      <div className="welcome-content">

        <span className="welcome-eyebrow">
          Below ur name spelling correct ahhh ?? 😏😏
        </span>

        <h1>
          Heyyy,
          <br />
          <span>Pragnaaa!</span>
        </h1>

        <p>
          I hopee u like thiss or maybee 
      u will feel like cringe idk but i tried for u dii 💗 
      sorry for hurting u sometimes dii 🥹🫂
        </p>

        <button
          className="welcome-button"
          onClick={() => setUnlocked(true)}
        >
          OPEN YOUR SURPRISE
          <span> → </span>
        </button>

        {unlocked && (
          <div className="panda-secret-message">
            Thikaa, click what I hate 😏
          </div>
        )}

        <div className="welcome-footer">
           💗🌷
        </div>

      </div>

      <div
        className={`welcome-panda ${unlocked ? 'panda-unlocked' : ''}`}
        onClick={handlePandaClick}
        role={unlocked ? 'button' : undefined}
        tabIndex={unlocked ? 0 : -1}
        onKeyDown={(e) => {
          if (unlocked && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            handlePandaClick()
          }
        }}
        aria-label={unlocked ? 'Open the flower surprise' : 'Panda'}
      >
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 40 }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={1.8} />
          <directionalLight position={[3, 5, 5]} intensity={2.5} />
          <pointLight position={[-3, 2, 3]} intensity={1.5} />

          <Panda />
        </Canvas>
      </div>

    </div>
  )
}

useGLTF.preload(`${import.meta.env.BASE_URL}models/panda.glb`)