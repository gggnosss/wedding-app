'use client';

import { motion } from 'framer-motion';
import { Heart, Camera } from 'lucide-react';
import Image from 'next/image';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  image?: string;
  side: 'left' | 'right';
}

export default function LoveStoryPage() {
  const timelineEvents: TimelineEvent[] = [
    {
      date: '2022年7月',
      title: '初めての出会い\nin THE SINGLE',
      description: '私たちの出会いは相席屋でした！\n20分間の相席時間で、君に決めた⭐\nまさに運命の出会いでした。',
      image: '/images/love-story/first-meeting.png',
      side: 'right'
    },
    {
      date: '2022年9月',
      title: '初デート',
      description: '美術館デートをしました。同じ作品を見て同じように感動している姿を見て、価値観が合うなと感じた瞬間でした。',
      side: 'left'
    },
    {
      date: '2022年12月',
      title: '付き合い始め',
      description: 'クリスマスイブの夜、イルミネーションの下で正式にお付き合いが始まりました。',
      image: '/images/love-story/relationship-start.png',
      side: 'right'
    },
    {
      date: '2023年5月',
      title: '初めての旅行',
      description: '京都へ二人で初めての旅行。桜は散っていたけれど、新緑の美しい季節で、たくさんの思い出を作りました。',
      image: '/images/love-story/first-trip.png',
      side: 'left'
    },
    {
      date: '2023年8月',
      title: '同棲開始',
      description: '一緒に住み始めました。料理を作ったり、掃除をしたり、日常の小さな幸せを共有するようになりました。',
      side: 'right'
    },
    {
      date: '2023年12月',
      title: '1周年記念',
      description: '付き合って1年の記念日。お互いに手紙を書いて交換しました。改めてお互いの気持ちを確認できた大切な日でした。',
      image: '/images/love-story/anniversary.png',
      side: 'left'
    },
    {
      date: '2024年3月',
      title: 'プロポーズ',
      description: '思い出の美術館で、こっそりと準備していた指輪でプロポーズしました。涙ながらに「はい」と言ってくれた瞬間は一生忘れません。',
      image: '/images/love-story/proposal.png',
      side: 'right'
    },
    {
      date: '2024年6月',
      title: '両家顔合わせ',
      description: 'お互いの家族と初めて会いました。緊張していましたが、両方の家族ともとても温かく迎えてくれて、安心しました。',
      side: 'left'
    },
    {
      date: '2024年9月',
      title: '前撮り撮影',
      description: '結婚式の前撮りをしました。ドレス姿を初めて見た時の感動は今でも忘れられません。',
      image: '/images/love-story/pre-wedding.png',
      side: 'right'
    },
    {
      date: '2024年12月',
      title: '結婚式当日',
      description: '今日という特別な日を、大切な皆様と一緒に迎えることができました。これからもよろしくお願いします。',
      image: '/images/love-story/wedding-day.png',
      side: 'left'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sage/20 rounded-full mb-6">
            <Camera className="w-8 h-8 text-sage" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-light text-accent mb-4">
            Love Story
          </h1>
          <div className="w-16 h-0.5 bg-sage mx-auto mb-6" />
          <p className="text-lg text-accent/80 max-w-2xl mx-auto">
            私たちの出会いから今日までの歩み
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-64 md:h-80 rounded-3xl overflow-hidden shadow-2xl mb-16"
        >
          <Image
            src="/images/love-story/hero-couple.png"
            alt="カップル写真"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-center">
            <p className="font-serif text-2xl md:text-3xl text-white font-light">
              Hayato & Eriko
            </p>
            <p className="text-white/90 mt-2">
              2022年7月 - 2025年12月
            </p>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line - Right edge for mobile, center for desktop */}
          <div className="absolute right-4 md:left-1/2 md:transform md:-translate-x-1/2 w-0.5 bg-sage/30 h-full" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center md:${
                  event.side === 'left' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Timeline Dot - Right edge for mobile, center for desktop */}
                <div className="absolute right-4 md:left-1/2 transform -translate-x-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-sage rounded-full border-4 border-white shadow-lg z-10" />

                {/* Content */}
                <div className={`w-full pr-12 md:w-5/12 md:pr-0 ${event.side === 'left' ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
                    {event.image && (
                      <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center px-4 py-2 bg-sage/10 rounded-full mb-4">
                        <span className="text-sage font-medium text-sm">
                          {event.date}
                        </span>
                      </div>
                      
                      <h3 className="font-serif text-xl font-medium text-accent mb-4 whitespace-pre-line">
                        {event.title}
                      </h3>
                      
                      <p className="text-accent/80 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Empty space for the other side - only on desktop */}
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="bg-secondary rounded-3xl p-8 md:p-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-sage/20 rounded-full mb-6">
              <Heart className="w-8 h-8 text-sage" />
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-light text-accent mb-6">
              これからも一緒に
            </h2>
            <p className="text-accent/80 leading-relaxed max-w-2xl mx-auto">
              たくさんの思い出を重ねてきた私たちですが、<br />
              今日からまた新しいストーリーが始まります。<br />
              これからも二人で手を取り合って、<br />
              素敵な未来を歩んでいきたいと思います。
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}