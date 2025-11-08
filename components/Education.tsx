export default function Education() {
  const achievements = [
    "Graduated with distinction (CGPA >3.6)",
    "Completed advanced coursework in AI/ML, Database Systems, and Software Architecture",
    "Led multiple team projects in full-stack development and cloud computing",
    "Active participant in coding competitions and hackathons"
  ]

  return (
    <section id="education" className="section-container bg-gradient-to-b from-gray-50 to-white">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">Education</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Strong academic foundation in software engineering principles and practices
        </p>
      </div>
      <div className="max-w-4xl mx-auto">
        <div className="card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-200/30 to-transparent rounded-bl-full"></div>
          
          <div className="relative z-10">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  Bachelor of Science in Software Engineering
                </h3>
                <p className="text-2xl text-primary-600 font-semibold mb-4">
                  Addis Ababa University
                </p>
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg font-semibold">
                    CGPA: &gt;3.6
                  </span>
                  <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold">
                    Graduated: 2019
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Achievements & Highlights:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <span className="text-primary-500 mt-1">✓</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

