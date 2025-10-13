'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export default function AboutPage() {
  const [activeProfile, setActiveProfile] = useState<'groom' | 'bride'>('groom');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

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

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % currentProfile.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + currentProfile.images.length) % currentProfile.images.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
  };

  // Reset image index when switching profiles
  const handleProfileSwitch = (profile: 'groom' | 'bride') => {
    setActiveProfile(profile);
    setCurrentImageIndex(0);
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/about/background.jpg"
          alt="About Us Background"
          fill
          className="object-cover"
        />
      </div>

      {/* Profile Selector - Fixed at top */}
      <div className="fixed top-16 left-0 right-0 z-30 px-6">
        <div className="flex bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg max-w-sm mx-auto">
            <button
              onClick={() => handleProfileSwitch('groom')}
              className={`flex-1 py-2 px-4 rounded-full font-medium text-sm transition-all duration-300 ${
                activeProfile === 'groom'
                  ? 'bg-sage text-white shadow-md'
                  : 'text-accent hover:bg-gray-50'
              }`}
            >
              新郎 Hayato
            </button>
            <button
              onClick={() => handleProfileSwitch('bride')}
              className={`flex-1 py-2 px-4 rounded-full font-medium text-sm transition-all duration-300 ${
                activeProfile === 'bride'
                  ? 'bg-sage text-white shadow-md'
                  : 'text-accent hover:bg-gray-50'
              }`}
            >
              新婦 Eriko
            </button>
          </div>
      </div>

      {/* Full Screen Image */}
      <div 
        className="fixed top-24 bottom-16 left-0 right-0 z-20 cursor-pointer"
        onClick={nextImage}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          src={currentProfile.images[currentImageIndex]}
          alt={`${currentProfile.name}の画像 ${currentImageIndex + 1}`}
          fill
          className="object-contain transition-opacity duration-500"
        />
        
        {/* Navigation Dots - Fixed at bottom */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {currentProfile.images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImageIndex(index);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}