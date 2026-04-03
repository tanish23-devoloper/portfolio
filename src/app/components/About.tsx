import { Code2, Sparkles, Target } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="./../assets/photo.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-2xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-600 rounded-2xl -z-10"></div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">
              Hi, I'm a Computer Science Student
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              I'm currently pursuing my degree in Computer Science with a passion for
              software development and problem-solving. I love creating elegant solutions
              to complex problems and am always eager to learn new technologies.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              With experience in full-stack development, I enjoy building applications
              that make a difference. My goal is to contribute to innovative projects
              that push the boundaries of what's possible with technology.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 pt-6">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <Code2 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900">Clean Code</h4>
                <p className="text-sm text-gray-600">Best Practices</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <Sparkles className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900">Innovative</h4>
                <p className="text-sm text-gray-600">Modern Solutions</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900">Focused</h4>
                <p className="text-sm text-gray-600">Result-Oriented</p>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="/resume.pdf"
                download
                className="inline-block px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
