'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, Heart, Users, Utensils, Crown } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const navigationItems = [
    {
      href: '/menu',
      title: 'Menu',
      subtitle: '本日のお料理',
      icon: Utensils,
      color: 'bg-sage',
      position: 'top-left'
    },
    {
      href: '/seating', 
      title: 'Seat Map',
      subtitle: '席次表',
      icon: Users,
      color: 'bg-primary',
      position: 'top-right'
    },
    {
      href: '/about',
      title: 'About Us', 
      subtitle: '新郎新婦プロフィール',
      icon: Crown,
      color: 'bg-warm-gray',
      position: 'bottom-left'
    },
    {
      href: '/love-story',
      title: 'Love Story',
      subtitle: 'ラブストーリー', 
      icon: Heart,
      color: 'bg-sage/80',
      position: 'bottom-right'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero/20250629浅草-151-2.jpg"
            alt="カップル写真"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
        </div>
        
        <div className="relative text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-eyesome-script text-5xl md:text-7xl lg:text-8xl font-normal text-white mb-8 leading-tight"
            >
              Welcome to Our Wedding
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-12"
            >
              <p className="text-xl md:text-2xl text-white/90 font-light mb-6">
                本日はお忙しい中
              </p>
              <p className="text-xl md:text-2xl text-white/90 font-light mb-6">
                私たちの結婚式にお越しいただき
              </p>
              <p className="text-xl md:text-2xl text-white/90 font-light mb-8">
                誠にありがとうございます
              </p>
              <p className="text-xl md:text-2xl text-white/90 font-light mb-6">
                皆様と共に過ごすこの特別な一日が、
              </p>
              <p className="text-xl md:text-2xl text-white/90 font-light mb-6">
                素晴らしい思い出になりますように
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mb-16"
            >
              <p className="font-serif text-3xl md:text-4xl text-white/95 font-light">
                HAYATO & ERIKO
              </p>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <ArrowDown className="w-6 h-6 text-white animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Navigation Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-light text-accent mb-6">
              Wedding Information
            </h2>
            <div className="w-16 h-0.5 bg-sage mx-auto mb-6" />
            <p className="text-lg text-accent/80 leading-relaxed max-w-2xl mx-auto">
              以下のメニューから、結婚式に関する情報をご覧いただけます
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
            {navigationItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Link href={item.href}>
                  <div className="relative h-48 md:h-56 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                    <div className={`absolute inset-0 ${item.color} opacity-90`} />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/10 to-black/20" />
                    
                    <div className="relative h-full flex flex-col items-center justify-center text-center p-6">
                      <div className="inline-flex p-4 rounded-full bg-white/20 backdrop-blur-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                        <item.icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-2">
                        {item.title}
                      </h3>
                      
                      <p className="text-white/90 text-sm md:text-base font-medium">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}