import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-blue-50 via-white to-purple-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-blue-600 font-medium">Hello, I'm</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900">
              Tanish Deshpande
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-gray-700">
              Computer Science Student & Data Scientist
            </h2>
          </div>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Passionate about building innovative solutions and creating impactful web
            applications. Specializing in modern technologies and clean code.
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <a
              href="https://github.com/tanish23-devoloper"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-900 text-white rounded-full hover:bg-gray-700 transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="www.linkedin.com/in/tanish-deshpande-30092a302"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="p-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors"
            >
              <Mail size={24} />
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 pt-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-600 hover:text-blue-600 transition-colors"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
