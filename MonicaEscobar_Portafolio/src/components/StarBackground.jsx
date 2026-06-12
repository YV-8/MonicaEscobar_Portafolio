import { useMemo } from 'react'

const STAR_COUNT = 100

export default function StarBackground() {
  const stars = useMemo(() =>
    Array.from({ length: STAR_COUNT }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 0.5,
      delay: `${Math.random() * 8}s`,
      duration: `${Math.random() * 6 + 4}s`,
    })),
  [])

  const animations = ['animate-twinkle', 'animate-twinkle-delayed', 'animate-twinkle-slow']

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {stars.map((star, index) => (
        <div
          key={star.id}
          className={`absolute rounded-full bg-white ${animations[index % animations.length]}`}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  )
}
