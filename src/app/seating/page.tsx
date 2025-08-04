'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

interface Guest {
  id: string;
  name: string;
  nameEn: string;
  relationship: string;
  table: string;
  isVip?: boolean;
  avatar: string;
  description: string;
}

interface Table {
  id: string;
  name: string;
  guests: Guest[];
  position: { x: number; y: number };
}

// ボタニカル装飾コンポーネント
const FloralDecoration = ({ className = "", isCorner = false }: { className?: string; isCorner?: boolean }) => (
  <div className={`absolute ${className}`}>
    <svg 
      width={isCorner ? "120" : "80"} 
      height={isCorner ? "120" : "80"} 
      viewBox="0 0 120 120" 
      className="text-sage/40 fill-current"
    >
      {/* 花と葉のSVGパス */}
      <path d="M30 60c-15-15 0-30 15-15s30 0 15 15-15 15-30 0z" className="text-rose-300/60 fill-current" />
      <path d="M70 50c-10-10 0-20 10-10s20 0 10 10-10 10-20 0z" className="text-pink-200/60 fill-current" />
      <path d="M50 80c-8-8 0-16 8-8s16 0 8 8-8 8-16 0z" className="text-rose-200/60 fill-current" />
      <path d="M20 40Q40 20 60 40Q50 50 30 60Q10 50 20 40" className="text-sage/30 fill-current" />
      <path d="M80 70Q100 50 120 70Q110 80 90 90Q70 80 80 70" className="text-sage/30 fill-current" />
      <path d="M40 100Q60 80 80 100Q70 110 50 120Q30 110 40 100" className="text-sage/30 fill-current" />
    </svg>
  </div>
);

// 花のリース装飾
const FloralWreath = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" className="absolute -top-2 -right-2">
    <circle cx="24" cy="24" r="20" fill="none" stroke="#9CAF88" strokeWidth="1" opacity="0.3" />
    <circle cx="24" cy="8" r="3" fill="#E8B4CB" opacity="0.6" />
    <circle cx="40" cy="24" r="3" fill="#D4A5C7" opacity="0.6" />
    <circle cx="24" cy="40" r="3" fill="#E8B4CB" opacity="0.6" />
    <circle cx="8" cy="24" r="3" fill="#D4A5C7" opacity="0.6" />
    <circle cx="35" cy="13" r="2" fill="#F5C6D4" opacity="0.7" />
    <circle cx="35" cy="35" r="2" fill="#F5C6D4" opacity="0.7" />
    <circle cx="13" cy="35" r="2" fill="#F5C6D4" opacity="0.7" />
    <circle cx="13" cy="13" r="2" fill="#F5C6D4" opacity="0.7" />
  </svg>
);

export default function SeatingPage() {
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);

  const mockGuests: Guest[] = [
    // テーブルA
    { id: 'A1', name: '柴田 修平 様', nameEn: 'Shuhei Shibata', relationship: '新郎上司', table: 'A', avatar: '/images/seating/guest-1.png', description: '新郎の直属の上司' },
    { id: 'A2', name: '飯田 英之介 様', nameEn: 'Einosuke Iida', relationship: '新郎上司', table: 'A', avatar: '/images/seating/guest-2.png', description: '新郎の部長' },
    { id: 'A3', name: '大牟禮 ゆう（仮） 様', nameEn: 'Yu Omure', relationship: '新郎上司', table: 'A', avatar: '/images/seating/guest-3.png', description: '新郎の先輩' },
    { id: 'A4', name: '瀬尾 政隆 様', nameEn: 'Masataka Seo', relationship: '新郎上司', table: 'A', avatar: '/images/seating/guest-4.png', description: '新郎の課長' },
    { id: 'A5', name: '山崎 たける（仮） 様', nameEn: 'Takeru Yamazaki', relationship: '新郎上司', table: 'A', avatar: '/images/seating/guest-5.png', description: '新郎のマネージャー' },
    { id: 'A6', name: '山本 りんな（仮） 様', nameEn: 'Rinna Yamamoto', relationship: '新郎上司', table: 'A', avatar: '/images/seating/guest-6.png', description: '新郎の同僚' },

    // テーブルB
    { id: 'B1', name: '平塚 啓太（仮） 様', nameEn: 'Keita Hiratsuka', relationship: '新婦上司', table: 'B', avatar: '/images/seating/guest-8.png', description: '新婦の上司' },
    { id: 'B2', name: '丸田 薫平 様', nameEn: 'Kumpei Maruta', relationship: '新婦上司', table: 'B', avatar: '/images/seating/guest-9.png', description: '新婦の部長' },
    { id: 'B3', name: '中江 寛大 様', nameEn: 'Kanta Nakae', relationship: '新婦上司', table: 'B', avatar: '/images/seating/guest-10.png', description: '新婦の先輩' },
    { id: 'B4', name: '勝又 穰太郎 様', nameEn: 'Jotaro Katsumata', relationship: '新婦上司', table: 'B', avatar: '/images/seating/guest-1.png', description: '新婦のマネージャー' },
    { id: 'B5', name: '井上 貫太郎 様', nameEn: 'Kantaro Inoue', relationship: '新婦上司', table: 'B', avatar: '/images/seating/guest-2.png', description: '新婦の同僚' },
    { id: 'B6', name: '橳島 拓朗（仮） 様', nameEn: 'Takuro Nudejima', relationship: '新婦上司', table: 'B', avatar: '/images/seating/guest-3.png', description: '新婦の課長' },

    // テーブルC
    { id: 'C1', name: '鈴木 丈浩様', nameEn: 'Takehiro Suzuki', relationship: '新郎友人', table: 'C', avatar: '/images/seating/guest-5.png', description: '大学時代の親友' },
    { id: 'C2', name: '山下 樹様', nameEn: 'Tatsuki Yamashita', relationship: '新郎友人', table: 'C', avatar: '/images/seating/guest-6.png', description: '同じサークルの仲間' },
    { id: 'C3', name: '萩原 貴利様', nameEn: 'Takatoshi Hagiwara', relationship: '新郎友人', table: 'C', avatar: '/images/seating/guest-7.png', description: '高校時代の友人' },
    { id: 'C4', name: '小室 壮一朗様', nameEn: 'Soichiro Komuro', relationship: '新郎友人', table: 'C', avatar: '/images/seating/guest-8.png', description: '旅行仲間' },
    { id: 'C5', name: '小笠原 世亜様', nameEn: 'Seia Ogasawara', relationship: '新郎友人', table: 'C', avatar: '/images/seating/guest-9.png', description: '部活の同期' },
    { id: 'C6', name: '中村 健様', nameEn: 'Ken Nakamura', relationship: '新郎友人', table: 'C', avatar: '/images/seating/guest-10.png', description: '留学時代の友人' },

    // テーブルD
    { id: 'D1', name: '江藤 彩乃様', nameEn: 'Ayano Eto', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-2.png', description: '中学時代の親友' },
    { id: 'D2', name: '佐々木 里桜様', nameEn: 'Rio Sasaki', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-3.png', description: 'アルバイト仲間' },
    { id: 'D3', name: '黒沢 千佳様', nameEn: 'Chika Kurosawa', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-4.png', description: 'ゲーム仲間' },
    { id: 'D4', name: '佐藤 千奈様', nameEn: 'China Sato', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-5.png', description: 'ダンス仲間' },
    { id: 'D5', name: '寺嶋 美那様', nameEn: 'Mina Terajima', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-6.png', description: 'スポーツ仲間' },
    { id: 'D6', name: '斉木 知春様', nameEn: 'Chiharu Saiki', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-7.png', description: '料理教室の友人' },
    { id: 'D7', name: '寺嶋 美弥様', nameEn: 'Miya Terajima', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-8.png', description: '映画仲間' },

    // テーブルE
    { id: 'E1', name: '小関 吾津様', nameEn: 'Gotsu Koseki', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-9.png', description: 'プロジェクトマネージャー' },
    { id: 'E2', name: '寺嶋 美弥子様', nameEn: 'Miyako Terajima', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-10.png', description: 'デザイナー' },
    { id: 'E3', name: '斉木 知春様', nameEn: 'Chiharu Saiki', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-1.png', description: 'エンジニア' },
    { id: 'E4', name: '斉木 怜奈様', nameEn: 'Reina Saiki', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-2.png', description: 'マーケティング' },
    { id: 'E5', name: '斉木 怜奈様', nameEn: 'Reina Saiki', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-3.png', description: 'セールス' },
    { id: 'E6', name: '古井 美恵子様', nameEn: 'Mieko Furui', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-4.png', description: '人事' },
    { id: 'E7', name: '斉井 一央様', nameEn: 'Kazuo Saii', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-5.png', description: '経理' },

    // テーブルF
    { id: 'F1', name: '西村 陽介様', nameEn: 'Yosuke Nishimura', relationship: '新婦友人', table: 'F', avatar: '/images/seating/guest-6.png', description: 'ディレクター' },
    { id: 'F2', name: '吉本 香奈様', nameEn: 'Kana Yoshimoto', relationship: '新婦友人', table: 'F', avatar: '/images/seating/guest-7.png', description: 'アナリスト' },
    { id: 'F3', name: '竹村 春龍様', nameEn: 'Haruru Takemura', relationship: '新婦友人', table: 'F', avatar: '/images/seating/guest-8.png', description: 'UI/UXデザイナー' },
    { id: 'F4', name: '中川 美織様', nameEn: 'Miori Nakagawa', relationship: '新婦友人', table: 'F', avatar: '/images/seating/guest-9.png', description: 'システムエンジニア' },
    { id: 'F5', name: '藤井 菊帯様', nameEn: 'Kikutai Fujii', relationship: '新婦友人', table: 'F', avatar: '/images/seating/guest-10.png', description: 'プロダクトマネージャー' },
    { id: 'F6', name: '中川 美織様', nameEn: 'Miori Nakagawa', relationship: '新婦友人', table: 'F', avatar: '/images/seating/guest-1.png', description: 'データサイエンティスト' },
    { id: 'F7', name: '杉本 春花様', nameEn: 'Haruka Sugimoto', relationship: '新婦友人', table: 'F', avatar: '/images/seating/guest-2.png', description: '品質管理' },

    // テーブルG
    { id: 'G1', name: '中村 陽翔様', nameEn: 'Haruto Nakamura', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-3.png', description: 'カメラ仲間' },
    { id: 'G2', name: '藤井 菊帯様', nameEn: 'Kikutai Fujii', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-4.png', description: 'ヨガ仲間' },
    { id: 'G3', name: '中川 美織様', nameEn: 'Miori Nakagawa', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-5.png', description: '登山仲間' },
    { id: 'G4', name: '杉本 知香様', nameEn: 'Chika Sugimoto', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-6.png', description: '読書会の友人' },
    { id: 'G5', name: '杉本 葉子様', nameEn: 'Yoko Sugimoto', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-7.png', description: 'ゴルフ仲間' },
    { id: 'G6', name: '斉藤 知香様', nameEn: 'Chika Saito', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-8.png', description: 'テニス仲間' },
    { id: 'G7', name: '斉藤 美子様', nameEn: 'Miko Saito', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-9.png', description: 'ランニング仲間' },
    { id: 'G8', name: '田中 大輔様', nameEn: 'Daisuke Tanaka', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-10.png', description: '職場の同僚' },

    // テーブルH
    { id: 'H1', name: '渡邊 拓樹 様', nameEn: 'Hiroki Watanabe', relationship: '新郎友人', table: 'H', avatar: '/images/seating/guest-1.png', description: '大学の友人' },
    { id: 'H2', name: '渋谷 暁 様', nameEn: 'Satoshi Shibuya', relationship: '新郎友人', table: 'H', avatar: '/images/seating/guest-2.png', description: 'サークル仲間' },
    { id: 'H3', name: '栗木 春綱 様', nameEn: 'Harutsuna Kuriki', relationship: '新郎友人', table: 'H', avatar: '/images/seating/guest-3.png', description: '趣味仲間' },
    { id: 'H4', name: '御代田 太一 様', nameEn: 'Taichi Miyoda', relationship: '新郎友人', table: 'H', avatar: '/images/seating/guest-4.png', description: '同期の友人' },
    { id: 'H5', name: '寄木 勝理 様', nameEn: 'Masataka Yoriki', relationship: '新郎友人', table: 'H', avatar: '/images/seating/guest-5.png', description: '地元の友人' },
    { id: 'H6', name: '小林 弘明 様', nameEn: 'Hiroaki Kobayashi', relationship: '新郎友人', table: 'H', avatar: '/images/seating/guest-6.png', description: '会社の同僚' },

    // テーブルI
    { id: 'I1', name: '渡辺 光一様', nameEn: 'Koichi Watanabe', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-9.png', description: '高校の友人' },
    { id: 'I2', name: '松本 由美様', nameEn: 'Yumi Matsumoto', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-10.png', description: '職場の友人' },
    { id: 'I3', name: '高橋 清様', nameEn: 'Kiyoshi Takahashi', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-1.png', description: '趣味の友人' },
    { id: 'I4', name: '中村 智子様', nameEn: 'Tomoko Nakamura', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-2.png', description: '大学の友人' },
    { id: 'I5', name: '林 和也様', nameEn: 'Kazuya Hayashi', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-3.png', description: 'サークル仲間' },
    { id: 'I6', name: '木村 明美様', nameEn: 'Akemi Kimura', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-4.png', description: '同期の友人' },
    { id: 'I7', name: '吉田 俊介様', nameEn: 'Shunsuke Yoshida', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-5.png', description: '地元の友人' },
    { id: 'I8', name: '安田 京子様', nameEn: 'Kyoko Yasuda', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-6.png', description: '会社の同僚' },

    // テーブルJ
    { id: 'J1', name: '藤田 雅彦様', nameEn: 'Masahiko Fujita', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-7.png', description: '学生時代の友人' },
    { id: 'J2', name: '橋本 沙織様', nameEn: 'Saori Hashimoto', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-8.png', description: '部活の仲間' },
    { id: 'J3', name: '岡本 徹様', nameEn: 'Toru Okamoto', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-9.png', description: '高校の友人' },
    { id: 'J4', name: '村田 千佳様', nameEn: 'Chika Murata', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-10.png', description: '職場の友人' },
    { id: 'J5', name: '清水 博様', nameEn: 'Hiroshi Shimizu', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-1.png', description: '趣味の友人' },
    { id: 'J6', name: '石井 愛様', nameEn: 'Ai Ishii', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-2.png', description: '大学の友人' },
    { id: 'J7', name: '西川 隆様', nameEn: 'Takashi Nishikawa', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-3.png', description: 'サークル仲間' },
    { id: 'J8', name: '前田 紀子様', nameEn: 'Noriko Maeda', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-4.png', description: '同期の友人' },

    // テーブルK
    { id: 'K1', name: '池田 修様', nameEn: 'Osamu Ikeda', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-5.png', description: '地元の友人' },
    { id: 'K2', name: '原田 香様', nameEn: 'Kaori Harada', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-6.png', description: '会社の同僚' },
    { id: 'K3', name: '谷口 一郎様', nameEn: 'Ichiro Taniguchi', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-7.png', description: '学生時代の友人' },
    { id: 'K4', name: '野口 美穂様', nameEn: 'Miho Noguchi', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-8.png', description: '部活の仲間' },
    { id: 'K5', name: '坂本 太郎様', nameEn: 'Taro Sakamoto', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-9.png', description: '高校の友人' },
    { id: 'K6', name: '内田 理恵様', nameEn: 'Rie Uchida', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-10.png', description: '職場の友人' },
    { id: 'K7', name: '宮本 健様', nameEn: 'Ken Miyamoto', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-1.png', description: '趣味の友人' },
    { id: 'K8', name: '久保 麻衣様', nameEn: 'Mai Kubo', relationship: '新婦友人', table: 'K', avatar: '/images/seating/guest-2.png', description: '大学の友人' },

    // テーブルL
    { id: 'L1', name: '福田 勝様', nameEn: 'Masaru Fukuda', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-3.png', description: 'サークル仲間' },
    { id: 'L2', name: '大野 奈美様', nameEn: 'Nami Ono', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-4.png', description: '同期の友人' },
    { id: 'L3', name: '石川 光男様', nameEn: 'Mitsuo Ishikawa', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-5.png', description: '地元の友人' },
    { id: 'L4', name: '山本 涼子様', nameEn: 'Ryoko Yamamoto', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-6.png', description: '会社の同僚' },
    { id: 'L5', name: '井上 浩様', nameEn: 'Hiroshi Inoue', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-7.png', description: '学生時代の友人' },
    { id: 'L6', name: '森川 文子様', nameEn: 'Fumiko Morikawa', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-8.png', description: '部活の仲間' },
    { id: 'L7', name: '古川 孝様', nameEn: 'Takashi Furukawa', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-9.png', description: '高校の友人' },
    { id: 'L8', name: '横山 洋子様', nameEn: 'Yoko Yokoyama', relationship: '新郎友人', table: 'L', avatar: '/images/seating/guest-10.png', description: '職場の友人' },

    // テーブルM
    { id: 'M1', name: '平野 進様', nameEn: 'Susumu Hirano', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-1.png', description: '趣味の友人' },
    { id: 'M2', name: '松田 恵美様', nameEn: 'Emi Matsuda', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-2.png', description: '大学の友人' },
    { id: 'M3', name: '安田 正様', nameEn: 'Tadashi Yasuda', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-3.png', description: 'サークル仲間' },
    { id: 'M4', name: '堀 雅美様', nameEn: 'Masami Hori', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-4.png', description: '同期の友人' },
    { id: 'M5', name: '川口 隆志様', nameEn: 'Takashi Kawaguchi', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-5.png', description: '地元の友人' },
    { id: 'M6', name: '秋山 由香様', nameEn: 'Yuka Akiyama', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-6.png', description: '会社の同僚' },
    { id: 'M7', name: '永井 豊様', nameEn: 'Yutaka Nagai', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-7.png', description: '学生時代の友人' },
    { id: 'M8', name: '片山 真紀様', nameEn: 'Maki Katayama', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-8.png', description: '部活の仲間' },

    // テーブルN
    { id: 'N1', name: '桜井 学様', nameEn: 'Manabu Sakurai', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-9.png', description: '高校の友人' },
    { id: 'N2', name: '杉山 直美様', nameEn: 'Naomi Sugiyama', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-10.png', description: '職場の友人' },
    { id: 'N3', name: '関口 昌様', nameEn: 'Masashi Sekiguchi', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-1.png', description: '趣味の友人' },
    { id: 'N4', name: '大塚 幸子様', nameEn: 'Sachiko Otsuka', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-2.png', description: '大学の友人' },
    { id: 'N5', name: '水野 亮様', nameEn: 'Ryo Mizuno', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-3.png', description: 'サークル仲間' },
    { id: 'N6', name: '金子 恵様', nameEn: 'Megumi Kaneko', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-4.png', description: '同期の友人' },
    { id: 'N7', name: '近藤 雄一様', nameEn: 'Yuichi Kondo', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-5.png', description: '地元の友人' },
    { id: 'N8', name: '後藤 典子様', nameEn: 'Noriko Goto', relationship: '新郎友人', table: 'N', avatar: '/images/seating/guest-6.png', description: '会社の同僚' },

    // テーブルO
    { id: 'O1', name: '小島 透様', nameEn: 'Toru Kojima', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-7.png', description: '学生時代の友人' },
    { id: 'O2', name: '上田 真由美様', nameEn: 'Mayumi Ueda', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-8.png', description: '部活の仲間' },
    { id: 'O3', name: '菊地 弘様', nameEn: 'Hiroshi Kikuchi', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-9.png', description: '高校の友人' },
    { id: 'O4', name: '竹内 美津子様', nameEn: 'Mitsuko Takeuchi', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-10.png', description: '職場の友人' },
    { id: 'O5', name: '山口 武様', nameEn: 'Takeshi Yamaguchi', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-1.png', description: '趣味の友人' },
    { id: 'O6', name: '飯田 順子様', nameEn: 'Junko Iida', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-2.png', description: '大学の友人' },
    { id: 'O7', name: '佐々木 信夫様', nameEn: 'Nobuo Sasaki', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-3.png', description: 'サークル仲間' },
    { id: 'O8', name: '中島 紀代様', nameEn: 'Kiyo Nakajima', relationship: '新婦友人', table: 'O', avatar: '/images/seating/guest-4.png', description: '同期の友人' },

    // テーブルP
    { id: 'P1', name: '野村 勉様', nameEn: 'Tsutomu Nomura', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-5.png', description: '地元の友人' },
    { id: 'P2', name: '河野 千春様', nameEn: 'Chiharu Kawano', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-6.png', description: '会社の同僚' },
    { id: 'P3', name: '岩田 明様', nameEn: 'Akira Iwata', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-7.png', description: '学生時代の友人' },
    { id: 'P4', name: '本田 智恵様', nameEn: 'Chie Honda', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-8.png', description: '部活の仲間' },
    { id: 'P5', name: '白石 純様', nameEn: 'Jun Shiraishi', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-9.png', description: '高校の友人' },
    { id: 'P6', name: '島田 悦子様', nameEn: 'Etsuko Shimada', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-10.png', description: '職場の友人' },
    { id: 'P7', name: '遠藤 健二様', nameEn: 'Kenji Endo', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-1.png', description: '趣味の友人' },
    { id: 'P8', name: '酒井 洋子様', nameEn: 'Yoko Sakai', relationship: '新郎友人', table: 'P', avatar: '/images/seating/guest-2.png', description: '大学の友人' },
  ];

  // 新郎新婦席データ
  const brideGroomTable = {
    id: 'BG',
    name: '新郎新婦席（高砂席）',
    guests: [
      { id: 'BG1', name: '新郎 颯人', nameEn: 'Hayato', relationship: '新郎', table: 'BG', avatar: '/images/seating/groom.png', description: '今日の主役' },
      { id: 'BG2', name: '新婦 瑛理子', nameEn: 'Eriko', relationship: '新婦', table: 'BG', avatar: '/images/seating/bride.png', description: '今日の主役' }
    ],
    position: { x: 50, y: 5 }
  };

  // テーブル配置データ（画像2のレイアウト A-P 16テーブル）
  const tables: Table[] = [
    // 上段 - A, B, E, F
    { id: 'A', name: 'テーブルA', guests: mockGuests.filter(g => g.table === 'A'), position: { x:  0, y: 20 } },
    { id: 'B', name: 'テーブルB', guests: mockGuests.filter(g => g.table === 'B'), position: { x: 20, y: 20 } },
    { id: 'E', name: 'テーブルE', guests: mockGuests.filter(g => g.table === 'E'), position: { x: 68, y: 20 } },
    { id: 'F', name: 'テーブルF', guests: mockGuests.filter(g => g.table === 'F'), position: { x: 88, y: 20 } },
    
    // 2段目 - C, D
    { id: 'C', name: 'テーブルC', guests: mockGuests.filter(g => g.table === 'C'), position: { x: 34, y: 35 } },
    { id: 'D', name: 'テーブルD', guests: mockGuests.filter(g => g.table === 'D'), position: { x: 54, y: 35 } },
    
    // 3段目 - G, H, K, L
    { id: 'G', name: 'テーブルG', guests: mockGuests.filter(g => g.table === 'G'), position: { x:  0, y: 50 } },
    { id: 'H', name: 'テーブルH', guests: mockGuests.filter(g => g.table === 'H'), position: { x: 20, y: 50 } },
    { id: 'K', name: 'テーブルK', guests: mockGuests.filter(g => g.table === 'K'), position: { x: 68, y: 50 } },
    { id: 'L', name: 'テーブルL', guests: mockGuests.filter(g => g.table === 'L'), position: { x: 88, y: 50 } },
    
    // 4段目 - I, J
    { id: 'I', name: 'テーブルI', guests: mockGuests.filter(g => g.table === 'I'), position: { x: 34, y: 65 } },
    { id: 'J', name: 'テーブルJ', guests: mockGuests.filter(g => g.table === 'J'), position: { x: 54, y: 65 } },
    
    // 5段目 - M, N, O, P
    { id: 'M', name: 'テーブルM', guests: mockGuests.filter(g => g.table === 'M'), position: { x:  0, y: 80 } },
    { id: 'N', name: 'テーブルN', guests: mockGuests.filter(g => g.table === 'N'), position: { x: 20, y: 80 } },
    { id: 'O', name: 'テーブルO', guests: mockGuests.filter(g => g.table === 'O'), position: { x: 68, y: 80 } },
    { id: 'P', name: 'テーブルP', guests: mockGuests.filter(g => g.table === 'P'), position: { x: 88, y: 80 } },
  ];

  return (
    <div className="min-h-screen relative" style={{
      background: 'linear-gradient(135deg, #F5F1EB 0%, #F9F6F1 30%, #F7F4EF 70%, #F3EFE8 100%)'
      // background: '#E0D1C1'
    }}>
      {/* ボタニカル装飾 - 四隅 */}
      {/* <FloralDecoration className="top-0 left-0" isCorner={true} />
      <FloralDecoration className="top-0 right-0 transform scale-x-[-1]" isCorner={true} />
      <FloralDecoration className="bottom-0 left-0 transform scale-y-[-1]" isCorner={true} />
      <FloralDecoration className="bottom-0 right-0 transform scale-[-1]" isCorner={true} /> */}
      {/* 四隅の花のリース */}
      <div className="absolute top-4 left-4">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#B8A082" strokeWidth="2" opacity="0.3" />
          <circle cx="40" cy="10" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="70" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="40" cy="70" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="10" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="60" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="60" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
        </svg>
      </div>
      <div className="absolute top-4 right-4">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#B8A082" strokeWidth="2" opacity="0.3" />
          <circle cx="40" cy="10" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="70" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="40" cy="70" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="10" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="60" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="60" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
        </svg>
      </div>
      <div className="absolute bottom-4 left-4">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#B8A082" strokeWidth="2" opacity="0.3" />
          <circle cx="40" cy="10" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="70" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="40" cy="70" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="10" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="60" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="60" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
        </svg>
      </div>
      <div className="absolute bottom-4 right-4">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#B8A082" strokeWidth="2" opacity="0.3" />
          <circle cx="40" cy="10" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="70" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="40" cy="70" r="4" fill="#E8B4CB" opacity="0.7" />
          <circle cx="10" cy="40" r="4" fill="#D4A5C7" opacity="0.7" />
          <circle cx="60" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="60" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="60" r="3" fill="#F5C6D4" opacity="0.8" />
          <circle cx="20" cy="20" r="3" fill="#F5C6D4" opacity="0.8" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* ヘッダー */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* 新郎新婦の名前とイラスト */}
          <div className="flex items-center justify-center mb-8">
            <div className="text-center mr-12">
              <p className="font-serif text-sm text-gray-600 mb-1">菅野家</p>
              <p className="font-serif text-sm text-gray-600">津田家</p>
            </div>
            
            <div className="text-center mr-8">
              <p className="text-sm text-gray-600 mb-2">結婚披露宴列席者御席次表</p>
            </div>

            {/* 新郎新婦のイラスト */}
            <div className="flex items-center justify-center mx-8">
              <Image
                src="/images/seating/新郎新婦_イラスト_フリー.png"
                alt="新郎新婦イラスト"
                width={120}
                height={150}
                className="object-contain"
              />
            </div>

            <div className="text-center ml-8">
              <div className="font-serif text-lg">
                <span className="mr-8">Hayato</span>
                <span>Eriko</span>
              </div>
            </div>

            <div className="text-center ml-12">
              <p className="text-sm text-gray-600">2025.12.06</p>
              <p className="text-sm text-gray-600">於 アプローズスクエア 東京迎賓館</p>
            </div>
          </div>
        </motion.div>

        {/* 席次図 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          // transition={{ duration: 0.8, delay: 0.3 }}
          // className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-sage/20 relative"
          className="rounded-3xl p-12 shadow-xl border border-sage/20 relative"
          style={{ background: '#F7F5F3' }}
        >
          {/* 会場レイアウト */}
          <div className="relative h-[700px] mb-12">
            {/* 新郎新婦席 (高砂席) */}
            <div
              className="absolute bg-gradient-to-r from-primary/30 to-sage/30 rounded-xl px-6 py-3 z-10 border-2 border-primary/20 flex items-center justify-center"
              style={{ 
                left: `${brideGroomTable.position.x}%`, 
                top: `${brideGroomTable.position.y}%`, 
                transform: 'translate(-50%, -50%)',
                minWidth: '120px'
              }}
            >
              <p className="font-serif text-sm font-bold text-accent text-center whitespace-nowrap">
                新郎 新婦
              </p>
            </div>
            {tables.map((table) => (
              <motion.div
                key={table.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                // transition={{ duration: 0.5, delay: 0.1 * parseInt(table.id.charCodeAt(0)) }}
                transition={{ duration: 0.2 }}
                className="absolute"
                style={{
                  left: `${table.position.x}%`,
                  top: `${table.position.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                {/* テーブルと花のリース */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full shadow-lg border-2 border-sage/30 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200">
                    <span className="font-serif text-xl font-bold text-accent">{table.id}</span>
                  </div>
                  {/* <FloralWreath /> */}
                  
                  {/* テーブル周りにゲスト名を配置 */}
                  {table.guests.map((guest, index) => {
                    let angle;
                    if (table.guests.length === 7) {
                      // 7人の場合は8人と同じ配置で、一番下（4番目）をスキップ
                      let adjustedIndex = index;
                      if (index >= 4) {
                        adjustedIndex = index + 1; // 4番目を飛ばして5番目以降に配置
                      }
                      angle = (360 / 8) * adjustedIndex; // 8分割
                    } else {
                      // 7人以外は通常の均等配置
                      angle = (360 / table.guests.length) * index;
                    }
                    // const angle = (360 / table.guests.length) * index;
                    const radius = 60;
                    const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
                    const y = Math.sin((angle - 90) * Math.PI / 180) * radius;
                    
                    return (
                      <div
                        key={guest.id}
                        className="absolute cursor-pointer hover:bg-white/80 px-1 py-0.5 rounded transition-all duration-200 text-center bg-white/50 backdrop-blur-sm"
                        style={{
                          left: `${64 + x}px`,
                          top: `${64 + y}px`,
                          transform: 'translate(-50%, -50%)',
                          width: '65px',
                          fontSize: '10px',
                          lineHeight: '1.1'
                        }}
                        onClick={() => setSelectedGuest(guest)}
                      >
                        <p className="text-accent font-medium leading-none">{guest.name}</p>
                      </div>
                    );
                  })}
                </div>

              </motion.div>
            ))}
          </div>


          {/* フッター */}
          <div className="text-center text-sm text-gray-600">
            <p>御両家の皆様 ご参列下さいまして真にお疲れ申し上げます</p>
          </div>
        </motion.div>
      </div>

      {/* ゲスト詳細ポップアップ */}
      <AnimatePresence>
        {selectedGuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedGuest(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", duration: 0.3 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedGuest(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-sage/20 to-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image
                    src={selectedGuest.avatar}
                    alt={selectedGuest.name}
                    width={60}
                    height={60}
                    className="rounded-full object-cover"
                  />
                </div>

                <h3 className="font-serif text-2xl font-bold text-accent mb-2">
                  {selectedGuest.name}
                </h3>
                <p className="text-gray-600 mb-2">{selectedGuest.nameEn}</p>
                
                <div className="bg-sage/10 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium text-accent">
                    {selectedGuest.relationship} | テーブル{selectedGuest.table}
                  </p>
                </div>

                <p className="text-gray-700 leading-relaxed">
                  {selectedGuest.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}