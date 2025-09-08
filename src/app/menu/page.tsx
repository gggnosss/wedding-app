'use client';

import { motion } from 'framer-motion';
import { BookOpen, Wine, Coffee, Utensils } from 'lucide-react';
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
      title: 'Appetizer',
      subtitle: '前菜',
      icon: Utensils,
      items: [
        {
          name: 'シーフードカルパッチョ',
          description: '旬の白身魚と海老のカルパッチョ　レモンオリーブオイルソース',
          image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=600&h=400&fit=crop'
        }
      ]
    },
    {
      title: 'Soup',
      subtitle: 'スープ',
      icon: Coffee,
      items: [
        {
          name: 'カボチャのポタージュ',
          description: '北海道産カボチャの温かなポタージュ　生クリームとパセリオイル'
        }
      ]
    },
    {
      title: 'Fish',
      subtitle: '魚料理',
      icon: Utensils,
      items: [
        {
          name: '真鯛のソテー',
          description: '瀬戸内産真鯛のソテー　季節野菜のラタトゥイユ添え　ブールブランソース',
          image: '/images/menu/fish.png'
        }
      ]
    },
    {
      title: 'Meat',
      subtitle: 'お肉料理',
      icon: Utensils,
      items: [
        {
          name: '国産牛フィレ肉のロースト',
          description: '厳選国産牛フィレ肉のロースト　季節野菜とマデラワインソース',
          image: '/images/menu/meat.png'
        }
      ]
    },
    {
      title: 'Dessert',
      subtitle: 'デザート',
      icon: Coffee,
      items: [
        {
          name: 'ウェディングケーキ',
          description: 'フランス産ヴァローナチョコレートとベリーのウェディングケーキ',
          image: '/images/menu/dessert.png'
        }
      ]
    }
  ];

  const drinkMenu = [
    {
      category: 'Champagne & Sparkling',
      items: [
        'Dom Pérignon Vintage 2010',
        'Veuve Clicquot Brut',
        'Prosecco di Valdobbiadene DOCG'
      ]
    },
    {
      category: 'Wine',
      items: [
        'Chablis Premier Cru 2019',
        'Sancerre Rouge 2018',
        'Barolo DOCG 2017'
      ]
    },
    {
      category: 'Cocktail',
      items: [
        'Signature Wedding Cocktail',
        'Classic Martini',
        'Whiskey Sour'
      ]
    },
    {
      category: 'Non-Alcoholic',
      items: [
        'フレッシュフルーツジュース',
        'スパークリングウォーター',
        'コーヒー・紅茶'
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
            <BookOpen className="w-8 h-8 text-sage" />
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
                <div className="p-8 md:p-12">
                  <div className="flex items-center justify-center mb-8">
                    <div className="inline-flex p-3 rounded-full bg-sage/10 mr-4">
                      <section.icon className="w-6 h-6 text-sage" />
                    </div>
                    <div className="text-center">
                      <h3 className="font-serif text-2xl font-light text-accent">
                        {section.title}
                      </h3>
                      {section.subtitle && (
                        <p className="text-accent/70 text-sm mt-1">
                          {section.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="mb-8 last:mb-0">
                      {item.image && (
                        <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="text-center">
                        <h4 className="font-serif text-xl font-medium text-accent mb-3">
                          {item.name}
                        </h4>
                        <p className="text-accent/80 leading-relaxed max-w-2xl mx-auto">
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

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {drinkMenu.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  className="text-center"
                >
                  <h3 className="font-serif text-xl font-medium text-accent mb-6 pb-2 border-b border-sage/30">
                    {category.category}
                  </h3>
                  <div className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <p
                        key={itemIndex}
                        className="text-accent/80 leading-relaxed"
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
            <p className="text-accent/80 leading-relaxed italic">
              お料理は季節の食材を使用しているため、内容が変更になる場合がございます。<br />
              アレルギーをお持ちの方は、スタッフまでお気軽にお声かけください。
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}