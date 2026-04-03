import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">&lt;Portfolio /&gt;</h3>
            <p className="text-gray-400">
              Computer Science Student & Data Scientist passionate about creating
              innovative solutions.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(
                (link) => (
                  <button
                    key={link}
                    onClick={() => {
                      const element = document.getElementById(link.toLowerCase());
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <div className="space-y-2 text-gray-400">
              <p>Email: tanishdeshpande5@gmail.cp,</p>
              <p>Phone: +91 7224937043</p>
              <p>Location: Madhya Pradesh, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 flex items-center gap-2">
            Made with <Heart size={16} className="text-red-500 fill-current" /> by Tanish Deshapande
          </p>
          <p className="text-gray-400">© {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
