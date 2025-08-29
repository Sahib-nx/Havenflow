import { motion, AnimatePresence } from 'framer-motion';


const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">ThemeCraft</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're passionate about making beautiful design accessible to everyone through carefully curated color palettes and gradients.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              ThemeCraft was born from the belief that great design should be accessible to everyone. 
              We curate and create beautiful color palettes and gradients that help designers, 
              developers, and creatives bring their visions to life.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Whether you're working on a website, mobile app, or any creative project, 
              our collection provides the perfect colors to match your vision and inspire your creativity.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '10K+', label: 'Color Palettes' },
                { number: '5K+', label: 'Gradients' },
                { number: '50K+', label: 'Happy Users' },
                { number: '99%', label: 'Satisfaction' }
              ].map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">What Makes Us Different</h3>
              <div className="space-y-4">
                {[
                  'Hand-curated color combinations',
                  'Professional-grade quality',
                  'Easy copy-paste functionality',
                  'Regular updates and new additions',
                  'Community-driven feedback',
                  'Free for everyone'
                ].map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="w-2 h-2 bg-yellow-300 rounded-full" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Alex Johnson', role: 'Founder & Designer', avatar: 'bg-gradient-to-br from-purple-400 to-pink-400' },
              { name: 'Sarah Chen', role: 'Lead Developer', avatar: 'bg-gradient-to-br from-blue-400 to-cyan-400' },
              { name: 'Mike Rodriguez', role: 'Color Curator', avatar: 'bg-gradient-to-br from-green-400 to-teal-400' }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className={`w-24 h-24 ${member.avatar} rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold`}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;