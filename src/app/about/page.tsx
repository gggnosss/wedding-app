'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export default function AboutPage() {
  const [activeProfile, setActiveProfile] = useState<'groom' | 'bride'>('groom');

  const groomProfile = {
    name: 'Hayato',
    nameJa: '颯人',
    images: [
      '/images/about/groom.png',
      '/images/about/groom_profile.png',
      '/images/about/groom_interests.png',
      '/images/about/groom_qa.png',
      '/images/about/groom_message.png'
    ]
  };

  const brideProfile = {
    name: 'Eriko',
    nameJa: '瑛理子',
    images: [
      '/images/about/bride.png',
      '/images/about/bride_profile.png',
      '/images/about/bride_interests.png',
      '/images/about/bride_qa.png',
      '/images/about/bride_message.png'
    ]
  };

  const currentProfile = activeProfile === 'groom' ? groomProfile : brideProfile;

  return (
    <div className="min-h-screen">
      {/* Section 1: Header */}
      <div className="h-40 bg-white/20 backdrop-blur-sm flex flex-col justify-center items-center px-4 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="font-eyesome-script text-4xl md:text-5xl font-normal text-accent mb-4">
            About Us
          </h1>
          <div className="w-16 h-0.5 bg-sage mx-auto mb-6" />
          <p className="text-lg text-accent/80 max-w-2xl mx-auto">
            新郎新婦のプロフィールをご紹介します
          </p>
        </motion.div>
      </div>

      {/* Section 2: Profile Selector */}
      <div className="sticky top-16 z-20 h-20 bg-white/90 backdrop-blur-sm flex items-center justify-center px-6">
        <div className="flex bg-gray-50 rounded-full p-2 shadow-md max-w-sm w-full">
          <button
            onClick={() => setActiveProfile('groom')}
            className={`flex-1 py-2 px-4 rounded-full font-medium text-sm transition-all duration-300 ${
              activeProfile === 'groom'
                ? 'bg-sage text-white shadow-md'
                : 'text-accent hover:bg-gray-100'
            }`}
          >
            新郎 Hayato
          </button>
          <button
            onClick={() => setActiveProfile('bride')}
            className={`flex-1 py-2 px-4 rounded-full font-medium text-sm transition-all duration-300 ${
              activeProfile === 'bride'
                ? 'bg-sage text-white shadow-md'
                : 'text-accent hover:bg-gray-100'
            }`}
          >
            新婦 Eriko
          </button>
        </div>
      </div>

      {/* Section 3: Background + Profile Images */}
      <div className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/about/background.jpg"
            alt="About Us Background"
            fill
            className="object-cover"
          />
        </div>

        {/* Profile Images */}
        <div className="relative z-10 flex flex-col">
          {currentProfile.images.map((imageSrc, index) => (
            <Image
              key={index}
              src={imageSrc}
              alt={`${currentProfile.name}の画像 ${index + 1}`}
              width={800}
              height={600}
              className="w-full h-auto object-cover block"
              style={{ display: 'block', marginTop: index === 0 ? '0' : '-1px' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}