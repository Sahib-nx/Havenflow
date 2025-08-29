import { Link } from 'react-router-dom';
// @ts-ignore -- motion namespace is used in JSX
import { motion } from 'framer-motion';
import { 
  Palette,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
} from 'lucide-react';

const Footer = () => (
  <footer className="bg-gradient-to-br from-slate-800 to-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="col-span-1 md:col-span-2"
        >
          <Link to="/" className="flex items-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 via-blue-500 to-green-700 rounded-xl flex items-center justify-center">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              ThemeCraft
            </span>
          </Link>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Your go-to platform for beautiful color palettes and gradients. 
            Discover, copy, and create stunning color schemes for all your design projects.
          </p>
          <div className="flex space-x-4">
            {[Facebook, Twitter, Instagram, Linkedin, Github].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-lg font-semibold mb-4 text-green-400">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { name: 'Home', path: '/' },
              { name: 'Themes', path: '/themes' },
              { name: 'Gradients', path: '/gradients' },
              { name: 'About', path: '/about' },
              { name: 'Contact', path: '/contact' }
            ].map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-300 hover:text-green-400 transition-colors duration-200">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold mb-4 text-blue-400">Resources</h3>
          <ul className="space-y-2">
            {['Color Theory', 'Design Tips', 'CSS Guide', 'API Documentation', 'Blog', 'Help Center'].map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="text-gray-400 text-sm mb-4 md:mb-0">
          © 2025 ThemeCraft. All rights reserved. Made with 💚 for designers worldwide.
        </p>
        <div className="flex space-x-6 text-sm">
          <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
            Cookie Policy
          </a>
        </div>
      </motion.div>
    </div>
  </footer>
);
export default Footer;