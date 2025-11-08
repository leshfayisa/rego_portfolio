export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      skills: ["Python", "JavaScript", "TypeScript", "C++", "Java", "C#", "Go (Golang)", "Rust"],
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "AI & Data Science",
      icon: "🤖",
      skills: [
        "Python (NumPy, Pandas, Matplotlib)",
        "Scikit-learn, TensorFlow, PyTorch, Keras",
        "SQL & Database Analytics",
        "Machine Learning & Deep Learning",
        "NLP (SpaCy, NLTK)",
        "Computer Vision (OpenCV)",
        "Cloud AI (AWS SageMaker, GCP)",
        "Data Preprocessing & ETL",
        "Model Evaluation & Optimization"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Full-Stack Development",
      icon: "🌐",
      skills: [
        "Responsive Web Applications",
        "UI/UX Design & Integration",
        "RESTful & GraphQL APIs",
        "Client-Side Routing",
        "Authentication & Authorization",
        "Performance Optimization",
        "State Management"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      title: "Front-End Development",
      icon: "🎨",
      skills: [
        "HTML5 & CSS3",
        "React & React Native",
        "Next.js Framework",
        "Tailwind CSS & Bootstrap",
        "Redux & Context API",
        "Material UI & Component Libraries",
        "Cross-Browser Compatibility",
        "Accessibility (WCAG 2.1)",
        "Progressive Web Apps (PWA)"
      ],
      color: "from-pink-500 to-pink-600"
    },
    {
      title: "Back-End Development",
      icon: "⚙️",
      skills: [
        "Node.js & Express.js",
        "Django & Flask (Python)",
        "Spring & Spring Boot (Java)",
        "API Design & Integration",
        "Microservices Architecture",
        "Database Design (SQL & NoSQL)",
        "MySQL, PostgreSQL, MongoDB",
        "ORM (Hibernate, Sequelize)",
        "Caching (Redis, Memcached)"
      ],
      color: "from-orange-500 to-orange-600"
    },
    {
      title: "Tools & Environments",
      icon: "🛠️",
      skills: ["VS Code & Eclipse", "Postman & Insomnia", "Figma & Adobe XD", "Jira & Trello", "Slack & Discord", "Git & GitHub", "Webpack & Vite"],
      color: "from-indigo-500 to-indigo-600"
    },
    {
      title: "DevOps & Cloud",
      icon: "☁️",
      skills: [
        "Docker & Containerization",
        "Kubernetes Orchestration",
        "Git & Version Control",
        "CI/CD (GitLab, Jenkins)",
        "AWS (EC2, S3, Lambda, RDS)",
        "Cloud Architecture",
        "Infrastructure as Code",
        "Monitoring & Logging"
      ],
      color: "from-cyan-500 to-cyan-600"
    }
  ]

  return (
    <section id="skills" className="section-container bg-white">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">Technical Skills</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A comprehensive toolkit spanning from AI/ML to cloud infrastructure
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="group card hover:scale-105 transition-all duration-300 relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-10 rounded-bl-full group-hover:opacity-20 transition-opacity`}></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 pb-2 border-b-2 border-primary-200 flex-1">
                  {category.title}
                </h3>
              </div>
              <ul className="space-y-2.5">
                {category.skills.map((skill, skillIndex) => (
                  <li 
                    key={skillIndex} 
                    className="text-gray-700 flex items-start gap-2 group/item hover:text-primary-600 transition-colors"
                  >
                    <span className={`text-primary-500 mt-1.5 group-hover/item:scale-125 transition-transform`}>▸</span>
                    <span className="text-sm md:text-base">{skill}</span>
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

