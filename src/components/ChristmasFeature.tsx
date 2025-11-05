'use client';

import { motion } from 'framer-motion';
import { Snowflake, Gift, Sparkles, Star, TreePine } from 'lucide-react';

export default function ChristmasFeature() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Snowflakes Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/20"
            initial={{
              top: -20,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              top: '100%',
              rotate: 360,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear',
            }}
          >
            <Snowflake className="w-4 h-4" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="inline-block mb-6"
          >
            <TreePine className="w-20 h-20 text-green-400" />
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-red-400 via-green-400 to-red-400 bg-clip-text text-transparent">
            Christmas Magic AI
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4">
            Transform yourself into Santa, elves, or magical winter characters
          </p>

          <div className="flex justify-center gap-4 mb-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            >
              <Star className="w-8 h-8 text-yellow-400" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-8 h-8 text-blue-400" />
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            >
              <Gift className="w-8 h-8 text-red-400" />
            </motion.div>
          </div>
        </motion.div>

        {/* Main Christmas Showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left: Before/After Cards */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="relative bg-gradient-to-br from-red-500/20 via-green-500/20 to-red-500/20 rounded-3xl p-8 border-2 border-red-500/50 backdrop-blur-sm overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Glowing effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-green-500/20 animate-gradient"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-green-500 rounded-full flex items-center justify-center">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Santa Transformation</h3>
                      <p className="text-gray-300">Become jolly St. Nick</p>
                    </div>
                  </div>

                  {/* Mock Image Placeholder */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                      <div className="aspect-square bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl mb-3 flex items-center justify-center">
                        <span className="text-4xl">👤</span>
                      </div>
                      <p className="text-center text-sm text-gray-300">Original</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      />
                      <div className="aspect-square bg-gradient-to-br from-red-500 to-green-500 rounded-xl mb-3 flex items-center justify-center relative z-10">
                        <span className="text-4xl">🎅</span>
                      </div>
                      <p className="text-center text-sm text-gray-300">AI Santa</p>
                    </div>
                  </div>
                </div>

                {/* Floating snowflakes */}
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, 180, 360] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-4 right-4"
                >
                  <Snowflake className="w-8 h-8 text-blue-300/50" />
                </motion.div>
              </motion.div>
            </div>

            {/* Additional transformation examples */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-6 border-2 border-green-500/50"
              >
                <div className="aspect-square bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl mb-3 flex items-center justify-center text-4xl">
                  🧝
                </div>
                <h4 className="font-bold text-white text-center">Christmas Elf</h4>
                <p className="text-xs text-gray-300 text-center mt-1">Santa's helper</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border-2 border-blue-500/50"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl mb-3 flex items-center justify-center text-4xl">
                  ⛄
                </div>
                <h4 className="font-bold text-white text-center">Snowman</h4>
                <p className="text-xs text-gray-300 text-center mt-1">Frosty style</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-3xl p-8 border border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-3xl font-bold text-white mb-8">Holiday Magic Features</h3>

              <div className="space-y-6">
                {[
                  {
                    icon: <TreePine className="w-6 h-6" />,
                    title: 'Winter Wonderland Scenes',
                    description: 'Transform into magical winter characters with AI',
                    color: 'from-green-500 to-emerald-500',
                  },
                  {
                    icon: <Gift className="w-6 h-6" />,
                    title: 'Animated Christmas Cards',
                    description: 'Create personalized holiday greetings',
                    color: 'from-red-500 to-pink-500',
                  },
                  {
                    icon: <Snowflake className="w-6 h-6" />,
                    title: 'Snow Effect Generator',
                    description: 'Add realistic falling snow to any video',
                    color: 'from-blue-500 to-cyan-500',
                  },
                  {
                    icon: <Star className="w-6 h-6" />,
                    title: 'Holiday Filters',
                    description: 'Santa hats, reindeer antlers, and more',
                    color: 'from-yellow-500 to-orange-500',
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                  >
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-400">{feature.description}</p>
                    </div>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      →
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-red-600 via-green-600 to-red-600 rounded-full text-white font-bold text-lg shadow-lg hover:shadow-red-500/50 transition-all duration-300 bg-[length:200%_100%] hover:bg-right animate-gradient"
              >
                Try Christmas Magic Now
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { number: '50K+', label: 'Santa Transformations' },
                { number: '100+', label: 'Holiday Filters' },
                { number: '4.9★', label: 'User Rating' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 * index }}
                  whileHover={{ y: -5 }}
                  className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl p-4 text-center border border-purple-500/30"
                >
                  <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
