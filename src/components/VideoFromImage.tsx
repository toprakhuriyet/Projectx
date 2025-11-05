'use client';

import { motion } from 'framer-motion';
import { Image as ImageIcon, Video, Heart, Dribbble, ArrowRight, Smartphone } from 'lucide-react';

export default function VideoFromImage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <div className="relative bg-gradient-to-br from-pink-900/40 to-orange-900/40 rounded-3xl p-8 md:p-12 border border-pink-500/30 backdrop-blur-sm overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}></div>
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: iPhone Mockup with Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* iPhone Frame */}
              <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20"></div>

                {/* Screen */}
                <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-[2.5rem] overflow-hidden aspect-[9/19] w-72 relative">
                  {/* Status bar */}
                  <div className="absolute top-0 left-0 right-0 pt-8 px-6 flex justify-between text-white text-xs z-10">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-4">📶</div>
                      <div className="w-4 h-4">🔋</div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="w-full space-y-6">
                      {/* Before/After Images */}
                      <div className="grid grid-cols-2 gap-3">
                        {/* Static Photo */}
                        <motion.div
                          className="bg-white/20 backdrop-blur-md rounded-2xl p-3 border border-white/30"
                        >
                          <div className="aspect-square bg-gradient-to-br from-orange-400 to-pink-400 rounded-xl flex items-center justify-center text-5xl mb-2">
                            👥
                          </div>
                          <p className="text-white text-xs text-center font-semibold">Photo</p>
                        </motion.div>

                        {/* Animated Video */}
                        <motion.div
                          animate={{
                            boxShadow: [
                              '0 0 20px rgba(236, 72, 153, 0.3)',
                              '0 0 40px rgba(236, 72, 153, 0.6)',
                              '0 0 20px rgba(236, 72, 153, 0.3)',
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="bg-white/20 backdrop-blur-md rounded-2xl p-3 border-2 border-pink-400 relative"
                        >
                          <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="aspect-square bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-5xl mb-2 relative overflow-hidden"
                          >
                            🦸‍♂️
                            {/* Play indicator */}
                            <motion.div
                              animate={{ opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                              className="absolute inset-0 flex items-center justify-center bg-black/30"
                            >
                              <Video className="w-8 h-8 text-white" />
                            </motion.div>
                          </motion.div>
                          <p className="text-white text-xs text-center font-semibold">Video ✨</p>
                        </motion.div>
                      </div>

                      {/* Icons */}
                      <div className="flex justify-center gap-4">
                        <motion.div
                          animate={{ y: [0, -5, 0], rotate: [0, 10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-2xl shadow-lg"
                        >
                          ❤️
                        </motion.div>
                        <motion.div
                          animate={{ y: [0, -5, 0], rotate: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                          className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-lg"
                        >
                          ⚽
                        </motion.div>
                      </div>

                      {/* Action Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-3 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full text-white font-bold shadow-lg"
                      >
                        Animate Now
                      </motion.button>
                    </div>
                  </div>

                  {/* Neon edges */}
                  <div className="absolute inset-0 rounded-[2.5rem] border-2 border-pink-400/50 pointer-events-none"></div>
                  <motion.div
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-[2.5rem] shadow-[inset_0_0_30px_rgba(236,72,153,0.3)] pointer-events-none"
                  ></motion.div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 360, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-2xl shadow-xl"
              >
                ✨
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 20, 0],
                  rotate: [0, -360, 0],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl shadow-xl"
              >
                🎬
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Info */}
          <div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-pink-500/20 border border-pink-500/50 rounded-full px-4 py-2 mb-6"
            >
              <ImageIcon className="w-5 h-5 text-pink-400" />
              <span className="text-pink-300 font-semibold">Photo to Video</span>
            </motion.div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Turn Photos Into
              <br />
              <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                Animated Videos
              </span>
            </h3>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Transform your friends into stylized action figures and watch them come to life!
              Add fun icons, effects, and animations to create shareable social media content.
            </p>

            <div className="space-y-6 mb-8">
              {[
                {
                  icon: <Smartphone className="w-5 h-5" />,
                  title: 'Mobile Optimized',
                  desc: 'Perfect for Instagram & TikTok',
                },
                {
                  icon: <Heart className="w-5 h-5" />,
                  title: 'Custom Stickers',
                  desc: 'Add love, sports, & emoji icons',
                },
                {
                  icon: <Video className="w-5 h-5" />,
                  title: 'Instant Animation',
                  desc: 'AI-powered motion in seconds',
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
                  <div className="p-3 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500 text-white group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-400">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-pink-600 to-orange-600 rounded-full text-white font-bold flex items-center gap-2 shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
            >
              Try It Free
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
