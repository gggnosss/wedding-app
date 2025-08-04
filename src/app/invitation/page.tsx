'use client';

import { motion } from 'framer-motion';
import { Heart, MapPin, Calendar, Users } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export default function InvitationPage() {
  const [selectedResponse, setSelectedResponse] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-secondary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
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
            結婚式へのご招待
          </h1>
          <div className="w-16 h-0.5 bg-sage mx-auto" />
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Invitation Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              {/* Couple Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-center mb-8"
              >
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=400&fit=crop"
                    alt="新郎新婦の写真"
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>

              <div className="text-center mb-12">
                <h2 className="font-serif text-4xl md:text-5xl font-light text-accent mb-6 leading-tight">
                  Taro & Hanako
                </h2>
                <p className="text-xl text-primary font-light mb-4">
                  私たちの結婚式
                </p>
                <p className="text-accent/80 leading-relaxed max-w-2xl mx-auto">
                  愛する二人の新しい門出を、大切な皆様と共にお祝いしていただきたく、
                  心よりご招待申し上げます。
                </p>
              </div>

              {/* Wedding Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-cream rounded-2xl p-6 text-center">
                  <Calendar className="w-8 h-8 text-sage mb-4 mx-auto" />
                  <h3 className="font-serif text-lg font-medium text-accent mb-2">
                    日時
                  </h3>
                  <p className="text-accent/80 font-medium">2024年12月31日（火）</p>
                  <div className="text-sm text-accent/70 mt-2">
                    <p>挙式：午後2時30分〜</p>
                    <p>披露宴：午後4時00分〜</p>
                  </div>
                </div>

                <div className="bg-cream rounded-2xl p-6 text-center">
                  <MapPin className="w-8 h-8 text-sage mb-4 mx-auto" />
                  <h3 className="font-serif text-lg font-medium text-accent mb-2">
                    会場
                  </h3>
                  <p className="text-accent/80 font-medium">〇〇ガーデンホール</p>
                  <div className="text-sm text-accent/70 mt-2">
                    <p>東京都港区〇〇1-2-3</p>
                    <p>TEL: 03-0000-0000</p>
                  </div>
                </div>

                <div className="bg-cream rounded-2xl p-6 text-center md:col-span-2">
                  <Users className="w-8 h-8 text-sage mb-4 mx-auto" />
                  <h3 className="font-serif text-lg font-medium text-accent mb-2">
                    ドレスコード
                  </h3>
                  <p className="text-accent/80">セミフォーマル</p>
                  <p className="text-sm text-accent/70 mt-2">
                    華やかな装いでお越しください
                  </p>
                </div>
              </div>

              {/* Personal Message */}
              <div className="bg-secondary rounded-2xl p-8 text-center">
                <p className="text-accent/80 leading-relaxed italic">
                  二人で歩む新しい人生の第一歩を、皆様と共に踏み出せることを心から楽しみにしています。
                </p>
              </div>
            </div>
          </motion.div>

          {/* RSVP Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h3 className="font-serif text-2xl font-light text-accent mb-6 text-center">
                ご出席のお返事
              </h3>
              
              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedResponse('attend')}
                  className={`w-full py-4 px-6 rounded-2xl font-medium transition-all duration-200 ${
                    selectedResponse === 'attend'
                      ? 'bg-sage text-white shadow-lg'
                      : 'bg-cream text-accent hover:bg-sage/10'
                  }`}
                >
                  ✓ 出席いたします
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedResponse('decline')}
                  className={`w-full py-4 px-6 rounded-2xl font-medium transition-all duration-200 ${
                    selectedResponse === 'decline'
                      ? 'bg-warm-gray text-white shadow-lg'
                      : 'bg-cream text-accent hover:bg-warm-gray/10'
                  }`}
                >
                  × 欠席いたします
                </motion.button>
              </div>

              {selectedResponse && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 p-4 bg-muted rounded-xl"
                >
                  <p className="text-sm text-accent/70 text-center">
                    {selectedResponse === 'attend' 
                      ? 'ありがとうございます！当日お会いできることを楽しみにしています。'
                      : 'ご連絡いただき、ありがとうございます。'
                    }
                  </p>
                </motion.div>
              )}

              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-xs text-accent/60 text-center leading-relaxed">
                  恐れ入りますが、
                  <span className="font-medium">11月30日</span>までに
                  ご返信をお願いいたします
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h4 className="font-serif text-lg font-medium text-accent mb-4 text-center">
                お問い合わせ
              </h4>
              <div className="text-sm text-accent/70 text-center space-y-2">
                <p>新郎：太郎</p>
                <p>TEL: 090-0000-0000</p>
                <p>新婦：花子</p>
                <p>TEL: 090-0000-0000</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}