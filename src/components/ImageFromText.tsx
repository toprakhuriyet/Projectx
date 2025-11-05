'use client';

import { motion } from 'framer-motion';
import { Type, Image as ImageIcon, Sparkles, Wand2 } from 'lucide-react';

export default function ImageFromText() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <div className="relative bg-gradient-to-br from-amber-900/40 to-blue-900/40 rounded-3xl p-8 md:p-12 border border-amber-500/30 backdrop-blur-sm overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#fbbf24 1px, transparent 1px), linear-gradient(90deg, #fbbf24 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}></div>
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Info & Text Input */}
          <div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/50 rounded-full px-4 py-2 mb-6"
            >
              <Type className="w-5 h-5 text-amber-400" />
              <span className="text-amber-300 font-semibold">Text to Image AI</span>
            </motion.div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Describe It,
              <br />
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                We Create It
              </span>
            </h3>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Type any description and watch AI transform your words into stunning,
              ultra-realistic images. From whimsical to photorealistic — anything is possible.
            </p>

            {/* Text Input Demo */}
            <div className="space-y-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm border border-amber-500/30 rounded-2xl p-6">
                <label className="text-amber-300 text-sm font-semibold mb-3 block flex items-center gap-2">
                  <Wand2 className="w-4 h-4" />
                  Your Prompt
                </label>
                <div className="bg-black/30 rounded-xl p-4 border border-amber-500/20 mb-4">
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-gray-300 text-sm leading-relaxed"
                  >
                    "A lion wearing sunglasses and headphones sipping tea on a London balcony
                    with Big Ben and the London Eye in the background — ultra-realistic style,
                    cinematic lighting"
                  </motion.p>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-2 text-amber-400 text-sm font-semibold cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generating image...</span>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    ⚡
                  </motion.div>
                </motion.div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: '🎨', label: 'Any Art Style' },
                  { icon: '⚡', label: '30sec Generation' },
                  { icon: '📐', label: 'HD Quality' },
                  { icon: '♾️', label: 'Unlimited Ideas' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 rounded-xl p-3 text-center border border-amber-500/20"
                  >
                    <div className="text-2xl mb-1">{item.icon}</div>
                    <div className="text-xs text-gray-300 font-semibold">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Generated Image Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Mobile App Frame */}
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2.5rem] p-4 shadow-2xl border-4 border-gray-700 max-w-sm mx-auto">
              {/* Screen */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-[2rem] overflow-hidden">
                {/* App Header */}
                <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-bold">AI Image Generator</h4>
                    <ImageIcon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-xs text-amber-100">Text to Image • Ultra-Realistic</div>
                </div>

                {/* Generated Image */}
                <div className="relative aspect-square bg-gradient-to-br from-amber-200 via-orange-300 to-blue-400 p-6">
                  {/* London skyline silhouette */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-gray-900/80 to-transparent"></div>

                  {/* Lion illustration */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, type: 'spring' }}
                    className="relative z-10 flex flex-col items-center justify-center h-full"
                  >
                    <div className="relative">
                      {/* Lion emoji with accessories */}
                      <div className="text-8xl mb-4 relative">
                        🦁
                        {/* Sunglasses overlay */}
                        <motion.div
                          animate={{ y: [0, -2, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl"
                        >
                          🕶️
                        </motion.div>
                        {/* Headphones */}
                        <motion.div
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute top-2 left-1/2 transform -translate-x-1/2 text-4xl"
                        >
                          🎧
                        </motion.div>
                      </div>

                      {/* Tea cup */}
                      <motion.div
                        animate={{
                          rotate: [0, -5, 5, 0],
                          y: [0, -3, 0],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-5xl"
                      >
                        ☕
                      </motion.div>
                    </div>

                    {/* London landmarks */}
                    <div className="absolute bottom-6 left-0 right-0 flex justify-around text-4xl opacity-70">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 0 }}
                      >
                        🏛️
                      </motion.div>
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      >
                        🎡
                      </motion.div>
                    </div>

                    {/* Cinematic lighting effect */}
                    <motion.div
                      animate={{
                        opacity: [0.2, 0.4, 0.2],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-br from-yellow-300/20 via-transparent to-transparent pointer-events-none"
                    ></motion.div>
                  </motion.div>

                  {/* Quality badge */}
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-xs text-white font-semibold border border-white/30">
                    4K Ultra HD
                  </div>
                </div>

                {/* Download/Share buttons */}
                <div className="p-4 bg-gray-900/50 grid grid-cols-2 gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="py-2 bg-gradient-to-r from-amber-600 to-orange-600 rounded-lg text-white text-sm font-bold"
                  >
                    Download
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

            {/* Floating sparkles */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-4 right-4 text-4xl"
            >
              ✨
            </motion.div>

            <motion.div
              animate={{
                y: [0, 20, 0],
                rotate: [360, 180, 0],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-4 left-4 text-4xl"
            >
              🎨
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
