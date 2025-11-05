'use client';

import { motion } from 'framer-motion';
import { Baby, Heart, Users, Sparkles, Camera } from 'lucide-react';

export default function BabyGenerator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <div className="relative bg-gradient-to-br from-rose-900/40 to-blue-900/40 rounded-3xl p-8 md:p-12 border border-rose-500/30 backdrop-blur-sm overflow-hidden">
        {/* Floating hearts background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-300/20 text-2xl"
              initial={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [null, `${Math.random() * 100}%`],
                x: [null, `${Math.random() * 100}%`],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              ❤️
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: App Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl p-8 shadow-2xl border-4 border-white/50 max-w-md mx-auto">
              {/* App Header */}
              <div className="text-center mb-8">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="inline-block mb-3"
                >
                  <Baby className="w-12 h-12 text-rose-500" />
                </motion.div>
                <h4 className="text-2xl font-bold text-gray-800 mb-1">Future Baby AI</h4>
                <p className="text-sm text-gray-600">Predict your baby's appearance</p>
              </div>

              {/* Parents Photos */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl p-6 mb-2 aspect-square flex items-center justify-center text-5xl shadow-lg">
                    👨
                  </div>
                  <p className="text-xs text-gray-700 font-semibold">Dad</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-pink-400 to-pink-500 rounded-2xl p-6 mb-2 aspect-square flex items-center justify-center text-5xl shadow-lg">
                    👩
                  </div>
                  <p className="text-xs text-gray-700 font-semibold">Mom</p>
                </div>
              </div>

              {/* Plus icon */}
              <motion.div
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="text-center mb-6"
              >
                <div className="inline-block bg-gradient-to-br from-rose-500 to-orange-500 rounded-full p-3">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </motion.div>

              {/* Baby Result */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', duration: 1, delay: 0.3 }}
                className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl p-8 text-center shadow-xl border-4 border-yellow-300 relative overflow-hidden"
              >
                {/* Glow effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent"
                ></motion.div>

                <div className="relative z-10">
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-7xl mb-3"
                  >
                    👶
                  </motion.div>
                  <h5 className="text-xl font-bold text-white mb-1">Your Future Baby</h5>
                  <p className="text-sm text-yellow-100">AI Generated Preview</p>

                  {/* Features */}
                  <div className="mt-4 space-y-2">
                    {['Blue eyes from dad', 'Smile from mom', 'Cute dimples'].map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 text-xs text-white font-semibold"
                      >
                        ✨ {feature}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Trust indicators */}
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <div className="bg-green-100 rounded-lg p-2">
                  <div className="text-lg font-bold text-green-700">98%</div>
                  <div className="text-xs text-green-600">Accurate</div>
                </div>
                <div className="bg-blue-100 rounded-lg p-2">
                  <div className="text-lg font-bold text-blue-700">500K+</div>
                  <div className="text-xs text-blue-600">Users</div>
                </div>
                <div className="bg-purple-100 rounded-lg p-2">
                  <div className="text-lg font-bold text-purple-700">4.9⭐</div>
                  <div className="text-xs text-purple-600">Rating</div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 text-5xl"
            >
              💕
            </motion.div>

            <motion.div
              animate={{
                y: [0, 15, 0],
                rotate: [0, -10, 10, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 text-5xl"
            >
              👶
            </motion.div>
          </motion.div>

          {/* Right: Info */}
          <div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-rose-500/20 border border-rose-500/50 rounded-full px-4 py-2 mb-6"
            >
              <Baby className="w-5 h-5 text-rose-400" />
              <span className="text-rose-300 font-semibold">Future Baby AI</span>
            </motion.div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Meet Your
              <br />
              <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
                Future Baby
              </span>
            </h3>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Upload photos of both parents and let AI predict what your future baby might look like.
              Our advanced technology analyzes facial features to create a realistic preview.
            </p>

            <div className="space-y-6 mb-8">
              {[
                {
                  icon: <Users className="w-5 h-5" />,
                  title: 'Couple Photo Upload',
                  desc: 'Simple and secure process',
                  color: 'from-blue-500 to-cyan-500',
                },
                {
                  icon: <Sparkles className="w-5 h-5" />,
                  title: 'AI Face Analysis',
                  desc: 'Advanced genetic prediction',
                  color: 'from-purple-500 to-pink-500',
                },
                {
                  icon: <Heart className="w-5 h-5" />,
                  title: 'Realistic Results',
                  desc: 'High accuracy baby preview',
                  color: 'from-rose-500 to-orange-500',
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                >
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-400">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust section */}
            <div className="bg-gradient-to-r from-rose-500/10 to-orange-500/10 border border-rose-500/30 rounded-2xl p-6 mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-xl">🔒</span>
                </div>
                <div>
                  <h5 className="font-bold text-white">Private & Secure</h5>
                  <p className="text-xs text-gray-400">Your photos are never stored</p>
                </div>
              </div>
              <p className="text-sm text-gray-300">
                We prioritize your privacy. All processing happens securely, and images are
                deleted immediately after generation.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-rose-600 to-orange-600 rounded-full text-white font-bold flex items-center gap-2 shadow-lg hover:shadow-rose-500/50 transition-all duration-300"
            >
              <Camera className="w-5 h-5" />
              See Your Future Baby
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
