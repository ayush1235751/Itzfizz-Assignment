import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Headline from './Headline'
import Stats from './Stats'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const carRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    // Load animation
    gsap.fromTo(carRef.current,
      { opacity: 0, scale: 0.7, y: 60 },
      { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'power3.out', delay: 0.3 }
    )

    // Scroll animation
    gsap.to(carRef.current, {
      y: -120,
      rotate: 15,
      scale: 0.85,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      }
    })
  }, [])

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black" />

      {/* Car Image */}
      <div ref={carRef} className="absolute z-10 w-[500px] md:w-[700px]">
        <img
          src="/car.png"
          alt="car"
          className="w-full object-contain drop-shadow-[0_0_60px_rgba(255,255,255,0.15)]"
        />
      </div>

      <Headline />
      <Stats />
    </div>
  )
}