import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Jason = () => {
  useGSAP(() => {
    gsap.set('.jason', {
      marginTop: '-80vh',
    })

    gsap
      .timeline({
        scrollTrigger: {
          trigger: '.jason',
          start: 'top 90%',
          end: '10% center',
          scrub: 2,
        },
      })
      .to('.first-vd', { opacity: 0, ease: 'power1.inOut', duration: 1 })
      .to(
        '.jason .img-box',
        {
          scrollTrigger: {
            trigger: '.jason',
            start: 'top center',
            end: '80% center',
            scrub: 2,
          },
          y: -300,
          duration: 1,
          ease: 'power1.inOut',
        },
        '<',
      )
  }, [])

  return (
    <section className="jason">
      <div className="jason-content max-w-lg">
        <h1>Jason Duval</h1>
        <q>Jason wants an easy life, but things just keep getting harder.</q>
        <p className="mt-12">
          Jason grew up around grifters and crooks. After a stint in the Army
          trying to shake off his troubled teens, he found himself in the Keys
          doing what he knows best, working for local drug runners. It might be
          time to try something new.
        </p>

        <div className="jason-2">
          <img src="/images/jason-2.webp" alt="" />
        </div>
      </div>
      <div className="img-box mt-96 space-y-5">
        <div className="jason-1">
          <img src="/images/jason-1.webp" alt="" />
        </div>
        <div className="jason-3">
          <img src="/images/jason-3.webp" alt="" />
        </div>
      </div>
    </section>
  )
}

export default Jason
