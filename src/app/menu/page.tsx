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
        {/* Canva Menu Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div 
            style={{
              position: 'relative',
              width: '100%',
              height: 0,
              paddingTop: '141.4286%',
              paddingBottom: 0,
              overflow: 'hidden',
              willChange: 'transform'
            }}
          >
            <iframe 
              loading="lazy" 
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                top: 0,
                left: 0,
                border: 'none',
                padding: 0,
                margin: 0
              }}
              src="https://www.canva.com/design/DAG1kTUyAcU/U-R4JUGZsTZACzKucMHG3g/view?embed" 
              allowFullScreen={true}
              allow="fullscreen"
            />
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