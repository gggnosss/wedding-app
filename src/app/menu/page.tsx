'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export default function MenuPage() {
  const [currentImage, setCurrentImage] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const images = [
    {
      src: "/images/menu/canva-menu-page1.png",
      alt: "Wedding Menu - Food Menu"
    },
    {
      src: "/images/menu/canva-menu-page2.png", 
      alt: "Wedding Menu - Drink Menu"
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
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

  const handleTapNavigation = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    
    if (clickX < width / 2) {
      prevImage();
    } else {
      nextImage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center py-16"
        >
          <h1 className="font-eyesome-script text-4xl md:text-5xl font-normal text-accent mb-4">
            Course Menu
          </h1>
          <div className="w-16 h-0.5 bg-sage mx-auto mb-6" />
          <p className="text-lg text-accent/80 max-w-2xl mx-auto">
            心を込めて選んだ<br />お料理とお飲み物をご紹介します
          </p>
        </motion.div>

        {/* Menu Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="pb-16"
        >
          <div className="w-full max-w-4xl mx-auto relative">
            <div 
              className="relative cursor-pointer"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onClick={handleTapNavigation}
            >
              <Image
                src={images[currentImage].src}
                alt={images[currentImage].alt}
                width={800}
                height={1200}
                className="w-full h-auto"
                priority
              />
              
              {/* Navigation indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImage(index);
                    }}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentImage ? 'bg-sage' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
              
              {/* Invisible tap zones for better UX indication */}
              <div className="absolute inset-0 flex">
                <div className="w-1/2 h-full" />
                <div className="w-1/2 h-full" />
              </div>
            </div>
            
            {/* Page indicator text */}
            <div className="text-center mt-4">
              <span className="text-sm text-gray-600">
                {currentImage + 1} / {images.length}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-secondary rounded-2xl p-8">
            <p className="text-accent/80 leading-loose italic">
              <br />
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}