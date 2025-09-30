'use client';

import { motion } from 'framer-motion';
import { Heart, Camera } from 'lucide-react';
import Image from 'next/image';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  image?: string;
  pathIcon?: string; // 波線上の小さなアイコン
  side: 'left' | 'right';
}

export default function LoveStoryPage() {
  const timelineEvents: TimelineEvent[] = [
    {
      date: '2022年7月',
      title: '初めての出会い\nin THE SINGLE',
      description: '私たちの出会いは相席屋でした！\n20分間の相席時間で、君に決めた⭐\nまさに運命の出会いでした。',
      image: '/images/love-story/S__35577874.jpg',
      pathIcon: '👥',
      side: 'right'
    },
    {
      date: '2022年9月',
      title: '交際スタート',
      description: 'いつもお酒を飲んでばかりだったので、告白ができなかった新郎。\nいざ新婦をドライブに誘うも、告白しきれず。\n痺れを切らした新婦のセリフ\n「今日告白してくれると思ったのに〜〜〜！」',
      pathIcon: '💕',
      side: 'left'
    },
    {
      date: '2022年12月',
      title: '初めてのクリスマスイブ🎄',
      description: '丸の内デートをした後、\n新婦宅でクリスマスパーティ\nその3年後、ふたりは婚約するのである…！',
      image: '/images/love-story/relationship-start.png',
      pathIcon: '🎄',
      side: 'right'
    },
    {
      date: '2023年4月',
      title: '石垣島旅行',
      description: 'オールインクルーシブのリゾートホテルにて\n新郎、新婦の食欲と食い意地、食後の膨れたお腹に惚れ直す。',
      image: '/images/love-story/first-trip.png',
      pathIcon: '✈️',
      side: 'left'
    },
    {
      date: '2023年8月',
      title: '同棲開始',
      description: '一緒に住み始めました。料理を作ったり、掃除をしたり、日常の小さな幸せを共有するようになりました。',
      pathIcon: '🏠',
      side: 'right'
    },
    {
      date: '2023年12月',
      title: '1周年記念',
      description: '付き合って1年の記念日。お互いに手紙を書いて交換しました。改めてお互いの気持ちを確認できた大切な日でした。',
      image: '/images/love-story/anniversary.png',
      pathIcon: '📝',
      side: 'left'
    },
    {
      date: '2024年3月',
      title: 'プロポーズ',
      description: '思い出の美術館で、こっそりと準備していた指輪でプロポーズしました。涙ながらに「はい」と言ってくれた瞬間は一生忘れません。',
      image: '/images/love-story/proposal.png',
      pathIcon: '💍',
      side: 'right'
    },
    {
      date: '2024年6月',
      title: '両家顔合わせ',
      description: 'お互いの家族と初めて会いました。緊張していましたが、両方の家族ともとても温かく迎えてくれて、安心しました。',
      pathIcon: '👨‍👩‍👧‍👦',
      side: 'left'
    },
    {
      date: '2024年9月',
      title: '前撮り撮影',
      description: '結婚式の前撮りをしました。ドレス姿を初めて見た時の感動は今でも忘れられません。',
      image: '/images/love-story/pre-wedding.png',
      pathIcon: '📸',
      side: 'right'
    },
    {
      date: '2024年12月',
      title: '結婚式当日',
      description: '今日という特別な日を、大切な皆様と一緒に迎えることができました。これからもよろしくお願いします。',
      image: '/images/love-story/wedding-day.png',
      pathIcon: '💒',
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

        {/* Wave Timeline */}
        <div className="relative min-h-[2000px]">
          {/* SVG Wave Path */}
          <svg 
            className="absolute inset-0 w-full h-full z-0" 
            viewBox="0 0 800 2000" 
            preserveAspectRatio="xMidYMin meet"
          >
            {/* Wave Path */}
            <path
              d="M400 50 Q200 150 400 250 T400 450 Q600 550 400 650 T400 850 Q200 950 400 1050 T400 1250 Q600 1350 400 1450 T400 1650 Q200 1750 400 1850"
              stroke="#9CAF88"
              strokeWidth="3"
              fill="none"
              opacity="0.6"
            />
          </svg>

          {/* Timeline Events positioned along the wave */}
          {timelineEvents.map((event, index) => {
            // Calculate position along the wave
            const yPosition = 50 + (index * 200);
            const isLeft = event.side === 'left';
            const xOffset = isLeft ? -250 : 50;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="absolute z-10"
                style={{
                  top: `${yPosition}px`,
                  left: `calc(50% + ${xOffset}px)`,
                  transform: 'translateX(-50%)',
                }}
              >
                {/* Path Icon on the wave */}
                <div 
                  className="absolute z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-xl border-3 border-sage"
                  style={{
                    left: isLeft ? '280px' : '-50px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                >
                  {event.pathIcon}
                </div>

                {/* Event Content */}
                <div className="w-80 bg-white rounded-3xl shadow-xl p-6">
                  {event.image && (
                    <div className="relative h-32 rounded-2xl overflow-hidden mb-4">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center px-3 py-1 bg-sage/10 rounded-full mb-3">
                      <span className="text-sage font-medium text-xs">
                        {event.date}
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-lg font-medium text-accent mb-3 whitespace-pre-line">
                      {event.title}
                    </h3>
                    
                    <p className="text-accent/80 text-sm leading-relaxed whitespace-pre-line">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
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