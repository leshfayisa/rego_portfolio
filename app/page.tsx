import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Education from '@/components/Education'
import Skills from '@/components/Skills'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <Education />
      <Skills />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Regasa Hordofa</h3>
            <p className="text-gray-400 mb-6">Full-Stack Software Engineer | AI/ML Specialist</p>
            <div className="flex items-center justify-center gap-6 mb-6">
              <a 
                href="mailto:regasafeyisa522@gmail.com"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Email
              </a>
              <a 
                href="https://linkedin.com/in/regasa-feyisa-81ba8a293"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Regasa Hordofa. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

