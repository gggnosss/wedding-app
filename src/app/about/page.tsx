'use client';

import { motion } from 'framer-motion';
import { Heart, User } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface QA {
  question: string;
  groomAnswer: string;
  brideAnswer: string;
}

export default function AboutPage() {
  const [activeProfile, setActiveProfile] = useState<'groom' | 'bride'>('groom');

  const groomProfile = {
    name: 'Taro',
    nameJa: '太郎',
    mainPhoto: '/images/about/groom-main.png',
    favoriteThings: [
      {
        name: 'コーヒー',
        image: '/images/about/groom-coffee.png'
      },
      {
        name: '読書',
        image: '/images/about/groom-reading.png'
      },
      {
        name: '写真撮影',
        image: '/images/about/groom-photography.png'
      },
      {
        name: '山登り',
        image: '/images/about/groom-hiking.png'
      },
      {
        name: '料理',
        image: '/images/about/groom-cooking.png'
      },
      {
        name: '音楽',
        image: '/images/about/groom-music.png'
      }
    ]
  };

  const brideProfile = {
    name: 'Hanako',
    nameJa: '花子',
    mainPhoto: '/images/about/bride-main.png',
    favoriteThings: [
      {
        name: 'ヨガ',
        image: '/images/about/bride-yoga.png'
      },
      {
        name: 'お花',
        image: '/images/about/bride-flowers.png'
      },
      {
        name: 'アート',
        image: '/images/about/bride-art.png'
      },
      {
        name: '旅行',
        image: '/images/about/bride-travel.png'
      },
      {
        name: 'お菓子作り',
        image: '/images/about/bride-baking.png'
      },
      {
        name: 'カフェ巡り',
        image: '/images/about/bride-cafe.png'
      }
    ]
  };

  const qaData: QA[] = [
    {
      question: 'お相手の性格は？',
      groomAnswer: '優しくて思いやりがあって、いつも周りの人を大切にしている。笑顔が素敵で、一緒にいると心が温かくなります。',
      brideAnswer: '真面目で責任感が強くて、とても頼りになる人。面白い話をしてくれて、いつも笑わせてくれます。'
    },
    {
      question: 'お相手の好きなところは？',
      groomAnswer: '困っている人を見つけたら必ず助けようとするところ。そして、どんな小さなことにも感謝の気持ちを忘れないところが大好きです。',
      brideAnswer: '家族や友人をとても大切にしているところ。そして、新しいことにチャレンジする勇気があるところを尊敬しています。'
    },
    {
      question: 'これから二人でしたいことは？',
      groomAnswer: '世界中をたくさん旅行して、いろんな文化や料理を体験したい。そして、いつか素敵なマイホームを建てたいです。',
      brideAnswer: '一緒に料理教室に通ったり、ガーデニングを始めたり。将来は家族が増えたら、みんなでキャンプにも行きたいです。'
    }
  ];

  const currentProfile = activeProfile === 'groom' ? groomProfile : brideProfile;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sage/20 rounded-full mb-6">
            <Heart className="w-8 h-8 text-sage" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-light text-accent mb-4">
            About Us
          </h1>
          <div className="w-16 h-0.5 bg-sage mx-auto mb-6" />
          <p className="text-lg text-accent/80 max-w-2xl mx-auto">
            新郎新婦のプロフィールをご紹介します
          </p>
        </motion.div>

        {/* Profile Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="flex bg-white rounded-full p-2 shadow-lg">
            <button
              onClick={() => setActiveProfile('groom')}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                activeProfile === 'groom'
                  ? 'bg-sage text-white shadow-md'
                  : 'text-accent hover:bg-gray-50'
              }`}
            >
              新郎 Taro
            </button>
            <button
              onClick={() => setActiveProfile('bride')}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                activeProfile === 'bride'
                  ? 'bg-sage text-white shadow-md'
                  : 'text-accent hover:bg-gray-50'
              }`}
            >
              新婦 Hanako
            </button>
          </div>
        </motion.div>

        {/* Profile Content */}
        <motion.div
          key={activeProfile}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            {/* Main Photo */}
            <div className="text-center mb-12">
              <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-2xl mb-6">
                <Image
                  src={currentProfile.mainPhoto}
                  alt={`${currentProfile.name}の写真`}
                  fill
                  className="object-cover"
                />
              </div>
              <h2 className="font-serif text-3xl font-light text-accent mb-2">
                {currentProfile.name}
              </h2>
              <p className="text-accent/70 text-lg">
                {currentProfile.nameJa}
              </p>
            </div>

            {/* Favorite Things Grid */}
            <div className="mb-12">
              <h3 className="font-serif text-2xl font-light text-accent text-center mb-8">
                好きなもの
              </h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {currentProfile.favoriteThings.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="group"
                  >
                    <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full">
                          {item.name}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Q&A Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
              <User className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-light text-accent mb-2">
              Question & Answer
            </h2>
            <p className="text-accent/70">お互いについて</p>
          </div>

          <div className="space-y-8">
            {qaData.map((qa, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-xl p-8 md:p-12"
              >
                <h3 className="font-serif text-xl font-medium text-accent text-center mb-8">
                  {qa.question}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-sage/10 rounded-full mb-4">
                      <span className="text-sage font-medium">新郎</span>
                    </div>
                    <p className="text-accent/80 leading-relaxed">
                      {qa.groomAnswer}
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-warm-gray/10 rounded-full mb-4">
                      <span className="text-warm-gray font-medium">新婦</span>
                    </div>
                    <p className="text-accent/80 leading-relaxed">
                      {qa.brideAnswer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}