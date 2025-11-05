'use client';

import { motion } from 'framer-motion';
import { Heart, Camera, Play, Download, Sparkles } from 'lucide-react';

export default function AnimateMemories() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <div className="relative bg-gradient-to-br from-blue-900/40 to-indigo-900/40 rounded-3xl p-8 md:p-12 border border-blue-500/30 backdrop-blur-sm overflow-hidden">
        {/* Animated circles background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border-2 border-blue-400/20"
              style={{
                width: `${100 + i * 50}px`,
                height: `${100 + i * 50}px`,
                left: '50%',
                top: '50%',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
                x: ['-50%', '-50%'],
                y: ['-50%', '-50%'],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Info */}
          <div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/50 rounded-full px-4 py-2 mb-6"
            >
              <Camera className="w-5 h-5 text-blue-400" />
              <span className="text-blue-300 font-semibold">Animate Memories</span>
            </motion.div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Bring Your Photos
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                To Life
              </span>
            </h3>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Transform static family photos into animated memories. Watch as AI adds subtle
              movements, breathing effects, and natural motion to make your precious moments
              feel alive again.
            </p>

            <div className="space-y-6 mb-8">
              {[
                {
                  icon: <Play className="w-5 h-5" />,
                  title: 'Natural Motion',
                  desc: 'Realistic breathing & subtle movements',
                  color: 'from-blue-500 to-cyan-500',
                },
                {
                  icon: <Heart className="w-5 h-5" />,
                  title: 'Preserve Memories',
                  desc: 'Add life to old family photos',
                  color: 'from-purple-500 to-pink-500',
                },
                {
                  icon: <Download className="w-5 h-5" />,
                  title: 'HD Export',
                  desc: 'Share on social media instantly',
                  color: 'from-indigo-500 to-blue-500',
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

            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-2xl p-6 mb-8">
              <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                Perfect For
              </h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Family reunions & celebrations</li>
                <li>• Vintage photo restoration</li>
                <li>• Memorial tributes</li>
                <li>• Social media content</li>
              </ul>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-bold flex items-center gap-2 shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
            >
              <Play className="w-5 h-5" />
              Animate Your Photo
            </motion.button>
          </div>

          {/* Right: Animated Photo Demo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Mobile App Interface */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 shadow-2xl border-4 border-gray-700 max-w-md mx-auto">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-4 mb-4">
                <h4 className="text-white font-bold text-lg mb-1">Animate Memories</h4>
                <p className="text-blue-100 text-xs">AI Photo Animation</p>
              </div>

              {/* Photo Frame */}
              <div className="relative bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-2xl p-4 mb-4">
                {/* London Background */}
                <div className="relative bg-gradient-to-b from-blue-200 to-blue-100 rounded-xl overflow-hidden aspect-[4/3]">
                  {/* Sky */}
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-300 to-blue-100"></div>

                  {/* Big Ben & London Eye */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/2">
                    <div className="absolute bottom-0 left-1/4 text-6xl">
                      <motion.div
                        animate={{ rotate: [0, 1, -1, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        🏛️
                      </motion.div>
                    </div>
                    <div className="absolute bottom-0 right-1/4 text-6xl">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                      >
                        🎡
                      </motion.div>
                    </div>
                  </div>

                  {/* Family - Parents and Child */}
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-end gap-2">
                    {/* Dad */}
                    <motion.div
                      animate={{
                        y: [0, -2, 0],
                        scale: [1, 1.02, 1],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: 0 }}
                      className="text-5xl"
                    >
                      👨
                    </motion.div>

                    {/* Child */}
                    <motion.div
                      animate={{
                        y: [0, -3, 0],
                        scale: [1, 1.03, 1],
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
                      className="text-4xl"
                    >
                      👧
                    </motion.div>

                    {/* Mom */}
                    <motion.div
                      animate={{
                        y: [0, -2, 0],
                        scale: [1, 1.02, 1],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: 0.4 }}
                      className="text-5xl"
                    >
                      👩
                    </motion.div>
                  </div>

                  {/* Animated circular overlay effect */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <motion.div
                      animate={{
                        scale: [0, 1.5],
                        opacity: [0.6, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="w-32 h-32 rounded-full border-4 border-blue-400"
                    />
                  </motion.div>

                  {/* Motion indicator */}
                  <div className="absolute top-3 right-3 bg-blue-600 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1 border border-blue-400">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Play className="w-3 h-3 text-white fill-white" />
                    </motion.div>
                    <span className="text-xs text-white font-bold">LIVE</span>
                  </div>
                </div>

                {/* Gradient glow effect */}
                <motion.div
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl"
                />
              </div>

              {/* Controls */}
              <div className="space-y-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-sm font-semibold">Animation Style</span>
                    <span className="text-blue-400 text-xs">Breathing</span>
                  </div>
                  <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: ['0%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Save
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="py-2 bg-white/10 rounded-lg text-white text-sm font-bold border border-white/20"
                  >
                    Share
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Floating hearts */}
            <motion.div
              animate={{
                y: [0, -30, 0],
                x: [0, 10, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 -right-8 text-5xl"
            >
              💙
            </motion.div>

            <motion.div
              animate={{
                y: [0, -20, 0],
                x: [0, -10, 0],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-8 -left-8 text-5xl"
            >
              💜
            </motion.div>

            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-1/2 -right-12 text-4xl"
            >
              ✨
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
