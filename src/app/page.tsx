import Navigation   from '@/components/Navigation'
import Hero         from '@/components/Hero'
import Services     from '@/components/Services'
import WhyUs        from '@/components/WhyUs'
import Process      from '@/components/Process'
import Results      from '@/components/Results'
import Testimonials from '@/components/Testimonials'
import FAQ          from '@/components/FAQ'
import Contact      from '@/components/Contact'
import Footer       from '@/components/Footer'
import FloatingCTA  from '@/components/FloatingCTA'
import BackToTop    from '@/components/BackToTop'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Results />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
      <BackToTop />
    </>
  )
}
