'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Image from 'next/image';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  image?: string;
}

interface YearGroup {
  year: string;
  events: TimelineEvent[];
}

export default function LoveStoryPage() {
  const timelineData: YearGroup[] = [
    {
      year: '2022',
      events: [
        {
          date: '7月',
          title: '🍺初めての出会い\n　　in THE SINGLE',
          description: '私たちの出会いは相席屋でした！\n20分間の相席時間で、君に決めた⭐\nまさに運命の出会いでした。',
          image: '/images/love-story/S__35577874.jpg'
        },
        {
          date: '9月',
          title: '❤️交際スタート',
          description: 'いつもお酒を飲んでばかりだったので、告白ができなかった新郎。\nいざ新婦をドライブに誘うも、告白しきれず。\n痺れを切らした新婦のセリフ\n「今日告白してくれると思ったのに〜〜〜！」',
          image: '/images/love-story/交際スタート.jpeg'
        },
        {
          date: '12月',
          title: '🎄初めてのクリスマスイブ',
          description: '丸の内デートをした後、\n新婦宅でクリスマスパーティ\nその3年後、ふたりは婚約するのである…！',
          image: '/images/love-story/初めてのクリスマスイブ.jpeg'
        }
      ]
    },
    {
      year: '2023',
      events: [
        {
          date: '4月',
          title: '🏝️石垣島旅行',
          description: 'オールインクルーシブのリゾートホテルにて遊び倒す新郎、\n新婦の食欲と食い意地、食後の膨れたお腹に惚れ直す。',
          image: '/images/love-story/石垣島旅行.jpeg'
        },
        {
          date: '11月',
          title: '🏠同棲開始',
          description: '急遽家を出なくてはならなくなった新婦\n新郎が住んでる浅草の家へ、ヘルプミー！\nそのまま一緒に住み始める。',
          image: '/images/love-story/同棲開始.jpeg'
        }
      ]
    },
    {
      year: '2024',
      events: [
        {
          date: '5月',
          title: '🎨付き合ってから毎回行ってるデザフェス',
          description: 'ハンドメイドの祭典であるデザフェスが\n大好きな新婦に引っ張られるうちに、\n新郎もハンドメイド作品にハマる。\n家にはデザフェスで購入された、\n謎な怪獣たちがたくさん飾られている。',
          image: '/images/love-story/付き合ってから毎回行ってるデザフェス.jpeg'
        },
        {
          date: '10月',
          title: '🏠引っ越し',
          description: '不動産屋さんから新婦との関係性を\n「婚約者ですか？」と尋ねられた新郎。\n思わず「はい」と言い、\n不動産屋にてフライングプロポーズをする。\nお気に入りのぬいぐるみたち、5体と2人の\n計7名の生活が始まる。',
          image: '/images/love-story/引っ越し.jpeg'
        },
        {
          date: '12月',
          title: '💍プロポーズ',
          description: '家にてクリスマスパーティーをし、\n最後にケーキを切ろうとした新婦の手を止め\n別室にて新婦がプレゼントしたセーターに着替えた\n新郎によるプロポーズ。\n時差で、10分後突然新婦爆泣き\n油断してプロポーズの瞬間に意味わからない服装をしているのは\n新婦の一生の後悔である。',
          image: '/images/love-story/プロポーズ.jpeg'
        }
      ]
    },
    {
      year: '2025',
      events: [
        {
          date: '3月',
          title: '💗両家顔合わせ&入籍',
          description: '両家顔合わせの日、\n婚姻届に両家父からサインをもらい\nその足で区役所まで提出。\n流石に疲労困憊だった2人、\n記念写真を撮るも笑顔がひきつる',
          image: '/images/love-story/両家顔合わせ&入籍.jpeg'
        },
        {
          date: '9月',
          title: '🇹🇷新婚旅行inトルコ',
          description: '「カッパドキアの気球が見たい！」\nという新婦の願いからトルコへ飛び立つ。\n9泊10日のトルコ旅で\n2人の絆はより強固なものとなったか？！',
          image: '/images/love-story/新婚旅行inトルコ.jpeg'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen relative">
      {/* Background Image - Using Next.js Image component */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/love-story/background.jpg"
          alt="Love Story Background"
          fill
          className="object-cover"
          style={{ zIndex: 0 }}
        />
      </div>
      
      {/* Background Overlay */}
      <div className="absolute inset-0 z-10 bg-white/20" />
      
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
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
            Love Story
          </h1>
          <div className="w-16 h-0.5 bg-sage mx-auto mb-6" />
          <p className="text-lg text-accent/80 max-w-2xl mx-auto">
            私たちの出会いから今日までの歩み
          </p>
        </motion.div>


        {/* Timeline */}
        <div className="relative">
          {timelineData.map((yearGroup) => (
            <div key={yearGroup.year} className="mb-16">
              {/* Year Header */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="sticky top-16 z-30 bg-transparent pb-4 mb-8 pt-4 ml-0 md:-ml-12"
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center mr-6 shadow-md">
                    <span className="text-white font-bold text-lg">{yearGroup.year}</span>
                  </div>
                </div>
              </motion.div>

              {/* Events for this year */}
              <div className="relative pl-6">
                {/* Vertical line for events */}
                <div className="absolute left-12 top-0 w-0.5 bg-sage/20 h-full" />
                
                <div className="space-y-8">
                  {yearGroup.events.map((event, eventIndex) => (
                    <motion.div
                      key={eventIndex}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: eventIndex * 0.1 }}
                      className="relative flex items-start"
                    >
                      {/* Month Label - Above content on mobile, Left on desktop */}
                      <div className="absolute left-12 -top-8 md:left-0 md:top-4 transform md:-translate-x-full md:pr-4">
                        <div className="bg-sage/10 px-3 py-1 rounded-full">
                          <span className="text-sage font-medium text-sm whitespace-nowrap">
                            {event.date}
                          </span>
                        </div>
                      </div>

                      {/* Timeline Dot */}
                      <div className="absolute left-6 w-3 h-3 bg-sage rounded-full border-2 border-white shadow-md z-10 transform -translate-x-1/2" />

                      {/* Content */}
                      <div className="ml-12 bg-transparent p-6 flex-1">
                        <div className="flex flex-col md:flex-row md:items-start gap-4">
                          {/* Image */}
                          {event.image && (
                            <div className="relative h-32 w-32 rounded-xl overflow-hidden mx-auto md:mx-0 flex-shrink-0">
                              <Image
                                src={event.image}
                                alt={event.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          
                          {/* Text Content */}
                          <div className="flex-1 text-center md:text-left">
                            <h3 className="font-serif text-lg md:text-xl font-medium text-accent mb-3 whitespace-pre-line leading-tight">
                              {event.title}
                            </h3>
                            
                            <p className="text-accent/80 text-sm leading-relaxed whitespace-pre-line">
                              {event.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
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