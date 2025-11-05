'use client';

import { motion } from 'framer-motion';
import { Video, Zap, Sparkles, Play } from 'lucide-react';

export default function AIVideoGenerator() {
  const characterCards = [
    {
      title: 'Cyberpunk Hero',
      emoji: '🦸',
      gradient: 'from-cyan-500 to-purple-600',
      glow: 'shadow-cyan-500/50',
    },
    {
      title: 'Fantasy Wizard',
      emoji: '🧙',
      gradient: 'from-purple-500 to-pink-600',
      glow: 'shadow-purple-500/50',
    },
    {
      title: 'Space Explorer',
      emoji: '👨‍🚀',
      gradient: 'from-blue-500 to-indigo-600',
      glow: 'shadow-blue-500/50',
    },
    {
      title: 'Dragon Warrior',
      emoji: '🐉',
      gradient: 'from-red-500 to-orange-600',
      glow: 'shadow-red-500/50',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-3xl blur-3xl"></div>

      <div className="relative bg-gradient-to-br from-gray-900/90 to-purple-900/90 rounded-3xl p-8 md:p-12 border border-purple-500/30 backdrop-blur-sm overflow-hidden">
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-purple-500/30 rounded-full"
              animate={{
                x: [Math.random() * 100 + '%', Math.random() * 100 + '%'],
                y: [Math.random() * 100 + '%', Math.random() * 100 + '%'],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: 'linear',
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
              className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-500/50 rounded-full px-4 py-2 mb-6"
            >
              <Video className="w-5 h-5 text-purple-400" />
              <span className="text-purple-300 font-semibold">AI Video Generator</span>
            </motion.div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Transform Into
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Fantasy Characters
              </span>
            </h3>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Create stunning cinematic videos where you become sci-fi heroes, fantasy warriors,
              or mythical beings. Our AI technology generates short, high-quality clips with
              professional-grade effects.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'Instant character transformation',
                'Cinematic quality output',
                '4K resolution support',
                'Multiple style presets',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                  <span className="text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white font-bold flex items-center gap-2 shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              <Play className="w-5 h-5" />
              Create Video
            </motion.button>
          </div>

          {/* Right: 3D Character Cards */}
          <div className="grid grid-cols-2 gap-6">
            {characterCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateY: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 10,
                  z: 50,
                }}
                className="relative group"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 shadow-2xl ${card.glow} border border-white/20 transition-all duration-300 group-hover:shadow-2xl`}
                >
                  {/* Glowing effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 rounded-2xl"
                    animate={{
                      x: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: index * 0.5,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="text-6xl mb-4 text-center transform group-hover:scale-110 transition-transform duration-300">
                      {card.emoji}
                    </div>
                    <h4 className="text-white font-bold text-center text-lg">
                      {card.title}
                    </h4>

                    {/* Play button overlay */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl"
                    >
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* 3D depth effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} rounded-2xl blur-xl opacity-50 -z-10 transform translate-y-2`}></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating Sparkles */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-8 right-8"
        >
          <Sparkles className="w-8 h-8 text-purple-400/50" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-8 left-8"
        >
          <Zap className="w-8 h-8 text-blue-400/50" />
        </motion.div>
      </div>
    </motion.div>
  );
}
