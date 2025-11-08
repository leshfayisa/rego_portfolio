export default function Experience() {
  const experiences = [
    {
      title: "AI/ML Engineer - LLM Optimization",
      company: "Epigos AI",
      period: "08/2022 – Present",
      location: "Remote",
      icon: "🤖",
      bullets: [
        "Fine-tuned GPT-3.5 and LLAMA 2 using Python, Hugging Face Transformers, OpenAI API, PyTorch, PEFT/LORA, and domain-specific datasets, achieving 15% improvement in task-specific accuracy.",
        "Optimized high-precision prompts and implemented dynamic prompt adaptation with A/B testing framework, resulting in 40% reduction in hallucination rates and improved LLM contextual accuracy.",
        "Built comprehensive evaluation pipelines to benchmark relevance, consistency, and hallucination rates, enabling data-driven model improvements.",
        "Developed production-ready RESTful APIs for serving models with <100ms latency, providing evaluation tools across teams using JSON and Weights & Biases for experiment tracking.",
        "Collaborated with cross-functional teams to integrate LLM solutions into production systems, handling millions of requests monthly."
      ]
    },
    {
      title: "Web Developer",
      company: "Andela",
      period: "09/2020 – Present",
      location: "Remote",
      icon: "🌐",
      bullets: [
        "Built 20+ responsive websites using HTML, CSS, and JavaScript, integrating React and Next.js for modern, performant interfaces with 95+ Lighthouse scores.",
        "Implemented comprehensive e-commerce solutions using Shopify and WooCommerce, including secure payment gateways, inventory management, and user authentication systems.",
        "Customized CMS platforms (WordPress, Contentful) for client-specific requirements, optimizing SEO performance and achieving 30% increase in organic traffic.",
        "Designed intuitive UI/UX assets using Figma and Adobe XD, improving user engagement metrics by 45% through data-driven design decisions.",
        "Led front-end development for multiple client projects, ensuring cross-browser compatibility and accessibility standards (WCAG 2.1 AA compliance)."
      ]
    },
    {
      title: "Backend Developer",
      company: "Npv (Remote Contract)",
      period: "2021 – 07/2024",
      location: "Remote",
      icon: "⚙️",
      project: "Contract Initiation & Management System (GitHub Project)",
      bullets: [
        "Applied MVC architecture patterns for scalable, maintainable codebase, reducing technical debt by 60% and improving code reusability.",
        "Designed and modeled RESTful APIs for seamless frontend-backend integration, supporting 10,000+ daily active users with 99.9% uptime.",
        "Implemented secure authentication and authorization systems using JWT tokens and JOI validation, preventing security vulnerabilities and ensuring data integrity.",
        "Integrated Stripe payment processing with webhook handling, processing $500K+ in transactions with zero payment failures.",
        "Leveraged GPT API for intelligent contract analysis, automated clause extraction, and smart contract recommendations, reducing manual review time by 70%."
      ]
    },
    {
      title: "Python Web Scraper Specialist",
      company: "Aya Data",
      period: "01/2023 – 06/2023",
      location: "Remote",
      icon: "🕷️",
      bullets: [
        "Developed robust Python scraping scripts using BeautifulSoup, Scrapy, and Selenium, plus JavaScript (Node.js) scripts for dynamic websites, handling 50M+ pages monthly.",
        "Performed advanced data cleaning and preprocessing with Pandas, NumPy, and JavaScript libraries, processing structured and unstructured data with 99.5% accuracy.",
        "Automated complex web scraping workflows with Python and JavaScript, ensuring efficient, reliable, and continuous data extraction with error handling and retry mechanisms.",
        "Created interactive data visualizations using Matplotlib, Seaborn, and Chart.js, generating actionable insights and performance reports for stakeholders.",
        "Optimized scraping and data pipelines for scalability and speed, reducing processing time by 65% and enabling seamless integration with AI/ML models for downstream analysis."
      ]
    },
    {
      title: "Full Stack Developer",
      company: "Microverse",
      period: "03/2020 – 06/2023",
      location: "Remote",
      icon: "💻",
      bullets: [
        "Built and deployed 15+ full-stack web applications with React, Node.js, and Express, following best practices and modern development patterns.",
        "Collaborated remotely with developers from 30+ countries using Git, Agile methodologies, and rigorous code reviews, maintaining 95% code quality standards.",
        "Managed and optimized PostgreSQL and MongoDB databases, implementing efficient indexing strategies and query optimization, reducing query time by 50%.",
        "Developed responsive, mobile-first front-end designs optimized for performance and UX, achieving 90+ mobile performance scores and improving user retention by 40%.",
        "Mentored junior developers and contributed to open-source projects, building a strong technical community and knowledge-sharing culture."
      ]
    }
  ]

  return (
    <section id="experience" className="section-container bg-white">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">Professional Experience</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Building innovative solutions and driving impact across AI/ML, web development, and cloud technologies
        </p>
      </div>
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div 
            key={index} 
            className="group card border-l-4 border-primary-500 hover:border-primary-600 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-100/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{exp.icon}</div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xl text-primary-600 font-semibold mb-1">{exp.company}</p>
                    <p className="text-sm text-gray-500">{exp.location}</p>
                    {exp.project && (
                      <p className="text-sm text-gray-600 italic mt-2 bg-primary-50 px-3 py-1 rounded-md inline-block">
                        📁 {exp.project}
                      </p>
                    )}
                  </div>
                </div>
                <span className="text-gray-600 font-semibold mt-2 md:mt-0 bg-gray-100 px-4 py-2 rounded-lg">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-3">
                {exp.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex items-start gap-3 text-gray-700 group/item">
                    <span className="text-primary-600 mt-1.5 font-bold text-lg">▸</span>
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

