import { useEffect, useState, useCallback, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'
import PandaIntro from './components/PandaIntro'

export default function App() {
  const [data, setData] = useState(null)
  const [playId, setPlayId] = useState(0)
  const [showMessage, setShowMessage] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const flowerAudio = useRef(null)

  const handleBloomComplete = useCallback(() => {
    setShowMessage(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    const audio = flowerAudio.current

    if (audio) {
      audio.currentTime = 0
      audio.volume = 0.45
      audio.play().catch((error) => {
        console.log('Audio playback failed:', error)
      })
    }

    setShowIntro(false)
  }, [])

  useEffect(() => {
    loadFonts().then((stacks) => {
      const atlas = buildAtlas(languages, stacks)
      const small = Math.min(window.innerWidth, window.innerHeight) < 700
      const t0 = performance.now()

      const flower = buildFlower(atlas.entries, {
        density: small ? 0.6 : 1
      })

      console.info(
        `[flower] ${flower.count} sentences · ${flower.languages} languages · ${(performance.now() - t0) | 0} ms`
      )

      setData({ atlas, flower })
    })

    const onKey = (e) => {
      if (e.key === 'r' || e.key === 'R') {
        setShowMessage(false)
        setPlayId((n) => n + 1)
      }
    }

    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <main className="flower-page">
      <audio
        ref={flowerAudio}
        src={`${import.meta.env.BASE_URL}audio/flower-music.mp3`}
        preload="auto"
      />

      <div className="flower-stage">
        {showIntro ? (
          <PandaIntro onComplete={handleIntroComplete} />
        ) : (
          <>
            <Canvas
              dpr={[1, 2]}
              gl={{
                antialias: false,
                powerPreference: 'high-performance'
              }}
              camera={{
                fov: 38,
                near: 0.05,
                far: 250,
                position: [3, 2, 4]
              }}
            >
              {data && (
                <Experience
                  key={playId}
                  atlas={data.atlas}
                  flower={data.flower}
                  playId={playId}
                  onBloomComplete={handleBloomComplete}
                />
              )}
            </Canvas>

            {showMessage && (
              <div className="friendship-reveal">

                <p className="friendship-main">
                  Some people are flowers. But You are my entire garden Diii
                  Pragnaaa Cutieeee 🌷🌸🥹🫂
                </p>

                <p className="friendship-second">
                  And no matter where life takes us, I wanna be your
                  best friend forever dii mireee 🫶🏻♾️💗🌍✨
                </p>

                <div className="friendship-extra">
                  <h2>
                    ♡ A Chapter I'll Never Rewrite ♡
                  </h2>

                  <p>
                    Of all the chapters in my life, the one where you
                    showed up and became my best friend is the one I
                    would never rewrite.

                    It changed how I saw myself, how I handled hard
                    days, and how deeply I believed in love that stays.

                    You filled that space with laughter, loyalty, and
                    a presence that feels like home.

                    My story would not be the same without you in it.
                    Not even close. ♡
                  </p>
                </div>

              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}