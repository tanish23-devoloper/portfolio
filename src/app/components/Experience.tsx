import { Briefcase, GraduationCap } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'Full-Stack Developer Intern',
      company: 'Tech Solutions Inc.',
      period: 'Jun 2024 - Present',
      description:
        'Developing and maintaining web applications using React, Node.js, and MongoDB. Collaborated with cross-functional teams to deliver high-quality software solutions.',
      achievements: [
        'Built REST APIs serving 10,000+ daily requests',
        'Improved application performance by 40%',
        'Implemented automated testing reducing bugs by 30%',
      ],
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency Co.',
      period: 'Jan 2024 - May 2024',
      description:
        'Created responsive and accessible user interfaces for client projects. Worked with modern frontend technologies and design systems.',
      achievements: [
        'Developed 15+ responsive websites',
        'Achieved 95+ Lighthouse scores',
        'Reduced page load times by 50%',
      ],
    },
    {
      title: 'Web Development Freelancer',
      company: 'Self-Employed',
      period: 'Jun 2023 - Dec 2023',
      description:
        'Provided web development services to small businesses and startups. Managed full project lifecycle from requirements to deployment.',
      achievements: [
        'Completed 20+ client projects',
        'Maintained 100% client satisfaction',
        'Generated $15k+ in revenue',
      ],
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      period: '2022 - 2026 (Expected)',
      gpa: '3.8/4.0',
      highlights: [
        'Dean\'s List (3 semesters)',
        'President of Computer Science Club',
        'Hackathon Winner - Best Innovation (2024)',
      ],
    },
    {
      degree: 'High School Diploma',
      school: 'Central High School',
      period: '2018 - 2022',
      gpa: '3.9/4.0',
      highlights: [
        'Valedictorian',
        'National Merit Scholar',
        'Computer Science Award',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience & Education</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-blue-600 text-white rounded-lg">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Work Experience</h3>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg p-6 relative">
                  {idx !== experiences.length - 1 && (
                    <div className="absolute left-8 top-full w-0.5 h-6 bg-blue-200"></div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900">{exp.title}</h4>
                      <p className="text-blue-600 font-medium">{exp.company}</p>
                      <p className="text-sm text-gray-500 mb-3">{exp.period}</p>
                      <p className="text-gray-600 mb-3">{exp.description}</p>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-purple-600 text-white rounded-lg">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg p-6 relative">
                  {idx !== education.length - 1 && (
                    <div className="absolute left-8 top-full w-0.5 h-6 bg-purple-200"></div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900">{edu.degree}</h4>
                      <p className="text-purple-600 font-medium">{edu.school}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <span>{edu.period}</span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded font-medium">
                          GPA: {edu.gpa}
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {edu.highlights.map((highlight, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-start">
                            <span className="text-purple-600 mr-2">•</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Certifications & Awards
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'AWS Certified Developer',
              'Meta Frontend Developer',
              'Google UX Design',
              'MongoDB Certified',
            ].map((cert, idx) => (
              <div
                key={idx}
                className="text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg"
              >
                <p className="font-medium text-gray-900">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
