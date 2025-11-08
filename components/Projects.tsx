export default function Projects() {
  const projects = [
    {
      title: "LLM Fine-Tuning Platform",
      description: "A comprehensive platform for fine-tuning and optimizing large language models including GPT-3.5 and LLAMA 2. Features dynamic prompt engineering, A/B testing capabilities, and comprehensive evaluation pipelines.",
      technologies: ["Python", "PyTorch", "Hugging Face", "OpenAI API", "PEFT/LORA", "FastAPI", "Weights & Biases"],
      category: "AI/ML",
      highlights: [
        "Reduced model hallucination rates by 40% through optimized prompt engineering",
        "Built RESTful APIs serving models to production with <100ms latency",
        "Implemented automated evaluation pipelines benchmarking relevance and consistency"
      ],
      icon: "🤖"
    },
    {
      title: "Contract Management System",
      description: "A full-stack contract initiation and management system with intelligent automation features. Includes secure authentication, payment processing, and AI-powered contract analysis.",
      technologies: ["Node.js", "Express", "React", "PostgreSQL", "JWT", "Stripe", "GPT API", "MVC Architecture"],
      category: "Full-Stack",
      highlights: [
        "Implemented secure JWT-based authentication with role-based access control",
        "Integrated Stripe for seamless payment processing",
        "Leveraged GPT API for intelligent contract analysis and automation"
      ],
      icon: "📄"
    },
    {
      title: "E-Commerce Platform",
      description: "A modern, responsive e-commerce solution built with React and Next.js. Features include secure payment integration, user management, SEO optimization, and custom CMS capabilities.",
      technologies: ["React", "Next.js", "Shopify", "WooCommerce", "Tailwind CSS", "Figma", "Stripe"],
      category: "Web Development",
      highlights: [
        "Increased conversion rates by 35% through optimized UI/UX design",
        "Implemented custom CMS for client-specific requirements",
        "Achieved 95+ Lighthouse performance score"
      ],
      icon: "🛒"
    },
    {
      title: "Web Scraping & Data Pipeline",
      description: "An automated web scraping system with advanced data processing capabilities. Handles dynamic websites, performs data cleaning, and generates insightful visualizations for business intelligence.",
      technologies: ["Python", "Scrapy", "Selenium", "BeautifulSoup", "Pandas", "NumPy", "Node.js", "Chart.js"],
      category: "Data Engineering",
      highlights: [
        "Processed 10M+ data points with 99.9% accuracy",
        "Automated workflows reducing manual work by 80%",
        "Built real-time dashboards for data visualization and insights"
      ],
      icon: "🕷️"
    },
    {
      title: "Cloud-Native Microservices Platform",
      description: "A scalable microservices architecture deployed on AWS with containerization. Features include API gateway, service mesh, automated CI/CD, and monitoring solutions.",
      technologies: ["Docker", "Kubernetes", "AWS (EC2, S3, Lambda)", "Node.js", "Express", "Redis", "PostgreSQL"],
      category: "DevOps & Cloud",
      highlights: [
        "Reduced deployment time from 2 hours to 15 minutes",
        "Scaled to handle 1M+ requests per day",
        "Implemented automated monitoring and alerting systems"
      ],
      icon: "☁️"
    },
    {
      title: "AI-Powered Chatbot System",
      description: "An intelligent chatbot system with natural language processing capabilities. Integrates with multiple LLM backends and provides context-aware responses for customer support.",
      technologies: ["Python", "NLP (SpaCy, NLTK)", "OpenAI API", "FastAPI", "React", "WebSocket", "Redis"],
      category: "AI/ML",
      highlights: [
        "Achieved 92% customer satisfaction rate",
        "Reduced response time from 5 minutes to <10 seconds",
        "Handles 10,000+ concurrent conversations"
      ],
      icon: "💬"
    }
  ]

  const categories = ["All", "AI/ML", "Full-Stack", "Web Development", "Data Engineering", "DevOps & Cloud"]

  return (
    <section id="projects" className="section-container bg-gradient-to-b from-white to-gray-50">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">Featured Projects</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A collection of innovative projects showcasing expertise across AI/ML, full-stack development, and cloud solutions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group card hover:scale-105 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-400/20 to-primary-600/20 rounded-bl-full"></div>
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{project.icon}</div>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
                  {project.category}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Achievements:</h4>
                <ul className="space-y-1">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-primary-500 mt-1">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-200">
                {project.technologies.slice(0, 4).map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                    +{project.technologies.length - 4} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

