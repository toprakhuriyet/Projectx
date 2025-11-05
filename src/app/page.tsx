'use client';

import { motion } from 'framer-motion';
import { Sparkles, Video, Image as ImageIcon, Baby, Heart, Snowflake, Wand2, Camera, Stars } from 'lucide-react';
import ChristmasFeature from '@/components/ChristmasFeature';
import AIVideoGenerator from '@/components/AIVideoGenerator';
import VideoFromImage from '@/components/VideoFromImage';
import ImageFromText from '@/components/ImageFromText';
import BabyGenerator from '@/components/BabyGenerator';
import AnimateMemories from '@/components/AnimateMemories';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow delay-700"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow delay-1000"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-16 h-16 text-purple-400" />
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              AI VIDEO GENERATOR
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Transform your memories into magical moments with cutting-edge AI technology
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white font-semibold text-lg shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                Get Started Free
              </button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Christmas Feature - Largest Showcase */}
      <ChristmasFeature />

      {/* Other Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          More Amazing Features
        </motion.h2>

        <div className="grid gap-12">
          {/* Feature 1: AI Video Generator */}
          <AIVideoGenerator />

          {/* Feature 2: Video from Image */}
          <VideoFromImage />

          {/* Feature 3: Image from Text */}
          <ImageFromText />

          {/* Feature 4: Baby Generator */}
          <BabyGenerator />

          {/* Feature 5: Animate Memories */}
          <AnimateMemories />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-sm py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center gap-8 mb-6">
            <motion.div whileHover={{ scale: 1.2, rotate: 5 }}>
              <Video className="w-8 h-8 text-purple-400" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.2, rotate: -5 }}>
              <ImageIcon className="w-8 h-8 text-blue-400" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.2, rotate: 5 }}>
              <Sparkles className="w-8 h-8 text-pink-400" />
            </motion.div>
          </div>

          <p className="text-gray-400">
            © 2025 AI Video Generator. Powered by cutting-edge AI technology.
          </p>
        </div>
      </footer>
    </main>
  );
}
