import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Palette,
  Copy,
  Eye,
  ArrowRight,
  Sparkles,
  Zap,
  Crown,
  Users,
  Check
} from 'lucide-react';

const Home = () => {
  const [copiedId, setCopiedId] = useState(null);
  const [copiedColor, setCopiedColor] = useState(null);

  const featuredThemes = [
    {
      id: 7,
      name: 'Electric Energy',
      category: 'energy',
      colors: ['#FF006E', '#FB5607', '#FFBE0B', '#8338EC', '#3A86FF'],
      gradient: 'linear-gradient(45deg, #FF006E, #FFBE0B, #8338EC)',
      author: 'PowerDesign',
      views: 8934
    },
    {
      id: 22,
      name: 'Mystic Galaxy',
      category: 'otherworld',
      colors: ['#240046', '#3C096C', '#5A189A', '#7B2CBF', '#9D4EDD'],
      gradient: 'linear-gradient(180deg, #240046, #9D4EDD)',
      author: 'CosmicArt',
      views: 6754
    },
    {
      id: 1,
      name: 'Peachy Dreams',
      category: 'warm',
      colors: ['#FFB5A7', '#FCD5CE', '#F8EDEB', '#F9DCC4', '#FEC89A'],
      gradient: 'linear-gradient(135deg, #FFB5A7, #FCD5CE, #F8EDEB)',
      author: 'PeachyVibes',
      views: 5432
    }
  ];

  const copyColors = (colors, themeId) => {
    const colorString = colors.join(', ');
    navigator.clipboard.writeText(colorString);
    setCopiedId(themeId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copySingleColor = (color, colorId) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(colorId);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-green-500 to-green-700" />
        
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <motion.h1 
                className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                Beautiful
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  Color Themes
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-blue-100 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Discover, create, and share stunning color palettes and gradients 
                for your next design project. Everything you need in one place.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <Link to="/themes">
                  <motion.button
                    className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-green-700 font-semibold rounded-full hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Explore Themes</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                
                <Link to="/gradients">
                  <motion.button
                    className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-green-700 transition-all duration-200 flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>View Gradients</span>
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative w-full h-96 lg:h-[500px]">
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/20 p-8"
                  animate={{ 
                    rotateY: [0, 5, 0, -5, 0],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                >
                  <div className="grid grid-cols-2 gap-4 h-full">
                    {featuredThemes.map((theme, index) => (
                      <motion.div
                        key={theme.name}
                        className="rounded-xl p-4 text-white flex flex-col justify-between"
                        style={{ background: theme.gradient }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="flex space-x-1">
                          {theme.colors.slice(0, 3).map((color, i) => (
                            <div
                              key={i}
                              className="w-4 h-4 rounded-full border-2 border-white/50"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">{theme.name}</h4>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Why Choose <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">ThemeCraft</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Everything you need to create stunning color schemes for your projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { icon: Palette, title: 'Curated Palettes', desc: '1000+ handpicked color combinations' },
              { icon: Zap, title: 'Instant Copy', desc: 'One-click copy in multiple formats' },
              { icon: Crown, title: 'Premium Quality', desc: 'Professional-grade color schemes' },
              { icon: Users, title: 'Community', desc: 'Share and discover with creators' }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Themes Preview */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Featured <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Themes</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Explore our most popular color palettes and gradients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredThemes.map((theme, index) => (
              <motion.div
                key={theme.name}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <div 
                    className="h-32 sm:h-40 relative"
                    style={{ background: theme.gradient }}
                  >
                    <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                      <button 
                        onClick={() => copyColors(theme.colors, theme.id)}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                          copiedId === theme.id 
                            ? 'bg-green-500' 
                            : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
                        }`}
                      >
                        {copiedId === theme.id ? (
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        ) : (
                          <Copy className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">{theme.name}</h3>
                    <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-4">
                      {theme.colors.map((color, i) => (
                        <button
                          key={i}
                          onClick={() => copySingleColor(color, `${theme.id}-${i}`)}
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg border-2 transition-all duration-200 flex items-center justify-center ${
                            copiedColor === `${theme.id}-${i}`
                              ? 'border-green-500 scale-110'
                              : 'border-gray-200 hover:scale-110 hover:border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        >
                          {copiedColor === `${theme.id}-${i}` && (
                            <Check className="w-5 h-5 text-white drop-shadow" />
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="text-xs sm:text-sm">by {theme.author}</span>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm">{theme.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <Link to="/themes">
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-200 text-sm sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Themes
              </motion.button>
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;