import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const stats = [
  { value: '58%', desc: 'Increase in pick up point use' },
  { value: '23%', desc: 'Decreased in customer phone calls' },
  { value: '27%', desc: 'Increase in pick up point use' },
  { value: '40%', desc: 'Decreased in customer phone calls' },
]

export default function Stats() {
  const statsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(statsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.15,
        delay: 1.2
      }
    )
  }, [])

  return (
    <div className="absolute bottom-10 z-20 w-full flex justify-center gap-8 md:gap-16 px-6 flex-wrap">
      {stats.map((stat, i) => (
        <div
          key={i}
          ref={el => statsRef.current[i] = el}
          className="text-center opacity-0"
        >
          <p className="text-white text-3xl md:text-4xl font-bold">{stat.value}</p>
          <p className="text-zinc-400 text-xs md:text-sm mt-1 max-w-[120px]">{stat.desc}</p>
        </div>
      ))}
    </div>
  )
}