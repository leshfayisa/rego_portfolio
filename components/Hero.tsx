import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-50 pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-400 rounded-full mix-blend-multiply blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="section-container relative z-10">
        <div className="text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 leading-tight">
              Regasa <span className="gradient-text">Hordofa</span>
            </h1>
            <div className="flex items-center justify-center gap-3">
              <div className="h-1 w-16 bg-gradient-to-r from-transparent to-primary-500"></div>
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-700">
                Software Engineer
              </h2>
              <div className="h-1 w-16 bg-gradient-to-l from-transparent to-primary-500"></div>
            </div>
            <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto">
              Full-Stack Developer | AI/ML Engineer | Cloud Solutions Architect
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-gray-600 pt-4">
            <a 
              href="mailto:regasafeyisa522@gmail.com" 
              className="group flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm md:text-base">regasafeyisa522@gmail.com</span>
            </a>
            <a 
              href="tel:+251900657025" 
              className="group flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm md:text-base">+251900657025</span>
            </a>
            <span className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full">
              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm md:text-base">Ethiopia (Open to Remote)</span>
            </span>
          </div>

          <div className="flex items-center justify-center gap-4 pt-6">
            <Link 
              href="https://linkedin.com/in/regasa-feyisa-81ba8a293"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-full hover:from-primary-700 hover:to-primary-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span className="font-semibold">Connect on LinkedIn</span>
            </Link>
            <a
              href="#projects"
              className="px-8 py-4 bg-white/80 backdrop-blur-sm text-primary-600 rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-primary-200 hover:border-primary-400 font-semibold"
            >
              View Projects
            </a>
          </div>

          <div className="max-w-4xl mx-auto pt-12 animate-slide-up">
            <div className="glass-card p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-gray-900">About Me</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                I'm a passionate <span className="font-semibold text-primary-600">Full-Stack Software Engineer</span> with deep expertise in 
                <span className="font-semibold text-primary-600"> AI/ML systems</span>, web automation, and scalable cloud applications. 
                With hands-on experience fine-tuning and deploying large language models like <span className="font-semibold">GPT-3.5</span> and 
                <span className="font-semibold"> LLAMA 2</span>, I specialize in building intelligent, high-performance software solutions.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg mt-4">
                My expertise spans the entire software development lifecycle—from designing intuitive UI/UX interfaces to developing 
                robust backend systems and deploying scalable cloud infrastructure. I'm particularly passionate about leveraging 
                cutting-edge AI technologies to solve complex problems and deliver reliable, innovative software solutions that 
                make a real impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

