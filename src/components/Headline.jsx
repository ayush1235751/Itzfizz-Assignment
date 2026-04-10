import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const letters = "W E L C O M E   I T Z F I Z Z".split('')

export default function Headline() {
  const lettersRef = useRef([])

  useEffect(() => {
    gsap.fromTo(lettersRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.05,
        delay: 0.5
      }
    )
  }, [])

  return (
    <div className="absolute top-10 z-20 flex flex-wrap justify-center gap-1 px-4">
      {letters.map((letter, i) => (
        <span
          key={i}
          ref={el => lettersRef.current[i] = el}
          className="text-white text-3xl md:text-5xl font-bold tracking-widest opacity-0"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </div>
  )
}