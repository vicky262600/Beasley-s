import Navbar      from '@/components/Navbar'
import Hero        from '@/components/Hero'
import Features    from '@/components/Features'
import About       from '@/components/About'
import Marquee     from '@/components/Marquee'
import MenuSection from '@/components/MenuSection'
import Atmosphere  from '@/components/Atmosphere'
import Contact     from '@/components/Contact'
import Footer      from '@/components/Footer'
import Cursor      from '@/components/Cursor'
import ParticleCanvas from '@/components/ParticleCanvas'

export default function Home() {
  return (
    <>
      <Cursor />
      <ParticleCanvas />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <Marquee />
        <MenuSection />
        <Atmosphere />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
