'use client';

import { motion } from 'framer-motion';
import { Utensils, Wine, Cake, Beef, IceCreamBowl, Fish, Soup, Salad } from 'lucide-react';
import Image from 'next/image';

interface MenuItem {
  name: string;
  description: string;
  image?: string;
}

interface MenuSection {
  title: string;
  subtitle?: string;
  items: MenuItem[];
  icon: React.ComponentType<{ className?: string }>;
}

export default function MenuPage() {
  const courseMenu: MenuSection[] = [
    {
      title: 'Premier',
      // subtitle: '前菜',
      icon: Salad,
      items: [
        {
          name: '～開花～\nベストブライダル特性\nサーモンのマリネと檸檬のコンポジション',
          description: '',
          image: ''
        }
      ]
    },
    {
      title: 'Deuxième',
      // subtitle: 'スープ',
      icon: Soup,
      items: [
        {
          name: 'カリフラワーのヴルーテ\nトリュフとヘーゼルナッツ添え',
          description: ''
        }
      ]
    },
    {
      title: 'Poisson',
      // subtitle: '魚料理',
      icon: Fish,
      items: [
        {
          name: '真鯛のバプール\nイベリコ豚のチョリソとピペラード',
          description: '',
          image: ''
        }
      ]
    },
    {
      title: 'Granité',
      // subtitle: 'お肉料理',
      icon: IceCreamBowl,
      items: [
        {
          name: 'ピンクグレープフルーツの\nフローズンジュレ',
          description: '',
          image: ''
        }
      ]
    },
    {
      title: 'Viande',
      // subtitle: 'デザート',
      icon: Beef,
      items: [
        {
          name: 'フォアグラ！！！',
          description: '',
          image: ''
        }
      ]
    },
    {
      title: 'Dessert',
      // subtitle: 'デザート',
      icon: Cake,
      items: [
        {
          name: '赤桃のムースと白桃のソルベ\nベリーニ仕立て',
          description: '',
          image: ''
        }
      ]
    }
  ];

  const drinkMenu = [
    {
      category: 'ワイン（白）',
      items: [
        'CHデロードブラン'
      ]
    },
    {
      category: 'ワイン（赤）',
      items: [
        'CHデュ・クロデロードボルドー シューぺリユール'
      ]
    },
    {
      category: 'ロゼワイン',
      items: [
        'プラネタロゼ',
        'プラネタ'
      ]
    },
    {
      category: 'ビール',
      items: [
        'サッポロエビス'
      ]
    },
    {
      category: 'ノンアルコールビール',
      items: [
        'サッポロプレミアムアルコールフリー'
      ]
    },
    {
      category: 'ウィスキー',
      items: [
        'デュワーズ ホワイトラベル'
      ]
    },
    {
      category: '焼酎',
      items: [
        '白水（麦）',
        '黒霧島（芋）'
      ]
    },
    {
      category: '日本酒',
      items: [
        '獺祭　純米大吟醸'
      ]
    },
    {
      category: 'カクテル',
      items: [
        'ウォッカ',
        'ジン'
      ]
    },
    {
      category: 'ソフトドリンク',
      items: [
        'ほうじ茶・ウーロン茶',
        'オレンジ・アップル',
        'ジンジャーエール・コーラ',
      ]
    },
    {
      category: 'ミネラルウォーター',
      items: [
        'スルジーヴァ ナチュラル',
        'スルジーヴァ スパークリング'
      ]
    },
    {
      category: 'パトリックフォン',
      items: [
        'メルロー種 赤ブドウジュース',
        'ソーヴィニヨン種 白ブドウジュース'
      ]
    }
  ];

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
            <Utensils className="w-8 h-8 text-sage" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-light text-accent mb-4">
            Wedding Menu
          </h1>
          <div className="w-16 h-0.5 bg-sage mx-auto mb-6" />
          <p className="text-lg text-accent/80 max-w-2xl mx-auto">
            本日皆様にお楽しみいただくお料理をご紹介いたします
          </p>
        </motion.div>

        {/* Course Menu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-light text-accent mb-2">
              Course Menu
            </h2>
            <p className="text-accent/70">コースメニュー</p>
          </div>

          <div className="space-y-12">
            {courseMenu.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden"
              >
                <div className="p-4 md:p-12">
                  <div className="flex items-center justify-center mb-4 md:mb-8">
                    <div className="inline-flex p-2 md:p-3 rounded-full bg-sage/10 mr-2 md:mr-4">
                      <section.icon className="w-4 h-4 md:w-6 md:h-6 text-sage" />
                    </div>
                    <div className="text-center">
                      <h3 className="font-serif text-lg md:text-2xl font-light text-accent">
                        {section.title}
                      </h3>
                      {section.subtitle && (
                        <p className="text-accent/70 text-xs md:text-sm mt-1">
                          {section.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="mb-4 md:mb-8 last:mb-0">
                      {item.image && (
                        <div className="relative h-24 md:h-48 rounded-2xl overflow-hidden mb-3 md:mb-6">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="text-center">
                        <h4 className="font-serif text-sm md:text-xl font-medium text-accent mb-2 md:mb-3 leading-tight md:leading-loose">
                          {item.name.split('\n').map((line, index) => (
                            <span key={index}>
                              {line}
                              {index < item.name.split('\n').length - 1 && <br />}
                            </span>
                          ))}
                        </h4>
                        <p className="text-accent/80 text-xs md:text-base leading-relaxed md:leading-loose max-w-2xl mx-auto">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Drink Menu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
              <Wine className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-light text-accent mb-2">
              Drink Menu
            </h2>
            <p className="text-accent/70">ドリンクメニュー</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-4 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
              {drinkMenu.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  className="text-center"
                >
                  <h3 className="font-serif text-sm md:text-xl font-medium text-accent mb-3 md:mb-6 pb-1 md:pb-2 border-b border-sage/30">
                    {category.category}
                  </h3>
                  <div className="space-y-2 md:space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <p
                        key={itemIndex}
                        className="text-accent/80 text-xs md:text-base leading-relaxed md:leading-loose"
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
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
              お料理は季節の食材を使用しているため、内容が変更になる場合がございます。<br />
              アレルギーをお持ちの方は、スタッフまでお気軽にお声かけください。
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}