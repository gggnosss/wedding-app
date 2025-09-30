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


        {/* Wave Timeline */}
        <div className="relative min-h-[3200px] md:min-h-[2800px]">
          {/* SVG Wave Path */}
          <svg 
            className="absolute inset-0 w-full h-full z-0" 
            viewBox="0 0 800 3000" 
            preserveAspectRatio="xMidYMin meet"
          >
            {/* Smooth Wave Path */}
            <path
              d="M400 100 C200 200 200 300 400 350 C600 400 600 500 400 650 C200 800 200 900 400 950 C600 1000 600 1100 400 1250 C200 1400 200 1500 400 1550 C600 1600 600 1700 400 1850 C200 2000 200 2100 400 2150 C600 2200 600 2300 400 2450 C200 2600 200 2700 400 2750"
              stroke="#9CAF88"
              strokeWidth="3"
              fill="none"
              opacity="0.6"
            />
          </svg>

          {/* Timeline Events positioned along the wave */}
          {timelineEvents.map((event, index) => {
            // Calculate position along the wave with more spacing
            const yPosition = 100 + (index * 400);
            const isLeft = event.side === 'left';
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="absolute z-10 w-full"
                style={{
                  top: `${yPosition}px`,
                }}
              >
                {/* Path Icon on the wave */}
                <div 
                  className="absolute z-20 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-sm md:text-xl border-2 md:border-3 border-sage"
                  style={{
                    left: '50%',
                    top: '80px',
                    transform: 'translateX(-50%)',
                  }}
                >
                  {event.pathIcon}
                </div>

                {/* Date and Title positioned along the wave */}
                <div 
                  className="absolute z-10 text-center"
                  style={{
                    left: isLeft ? '20%' : '60%',
                    top: '20px',
                    width: '120px',
                  }}
                >
                  <div className="text-accent font-medium text-xs mb-2">
                    {event.date}
                  </div>
                  <div className="text-accent font-serif text-sm font-medium whitespace-pre-line leading-tight">
                    ~{event.title}~
                  </div>
                </div>

                {/* Image and Description */}
                <div 
                  className="absolute"
                  style={{
                    left: isLeft ? '55%' : '15%',
                    top: '120px',
                    width: '180px',
                  }}
                >
                  {/* Image */}
                  {event.image && (
                    <div className="relative h-32 w-32 rounded-2xl overflow-hidden mx-auto mb-4">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  
                  {/* Description text */}
                  <div className="text-center px-2">
                    <p className="text-accent/80 text-xs leading-relaxed whitespace-pre-line">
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