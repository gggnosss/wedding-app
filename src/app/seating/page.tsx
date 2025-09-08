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
// const FloralDecoration = ({ className = "", isCorner = false }: { className?: string; isCorner?: boolean }) => (
//   <div className={`absolute ${className}`}>
//     <svg 
//       width={isCorner ? "120" : "80"} 
//       height={isCorner ? "120" : "80"} 
//       viewBox="0 0 120 120" 
//       className="text-sage/40 fill-current"
//     >
//       {/* 花と葉のSVGパス */}
//       <path d="M30 60c-15-15 0-30 15-15s30 0 15 15-15 15-30 0z" className="text-rose-300/60 fill-current" />
//       <path d="M70 50c-10-10 0-20 10-10s20 0 10 10-10 10-20 0z" className="text-pink-200/60 fill-current" />
//       <path d="M50 80c-8-8 0-16 8-8s16 0 8 8-8 8-16 0z" className="text-rose-200/60 fill-current" />
//       <path d="M20 40Q40 20 60 40Q50 50 30 60Q10 50 20 40" className="text-sage/30 fill-current" />
//       <path d="M80 70Q100 50 120 70Q110 80 90 90Q70 80 80 70" className="text-sage/30 fill-current" />
//       <path d="M40 100Q60 80 80 100Q70 110 50 120Q30 110 40 100" className="text-sage/30 fill-current" />
//     </svg>
//   </div>
// );

// 花のリース装飾
// const FloralWreath = () => (
//   <svg width="48" height="48" viewBox="0 0 48 48" className="absolute -top-2 -right-2">
//     <circle cx="24" cy="24" r="20" fill="none" stroke="#9CAF88" strokeWidth="1" opacity="0.3" />
//     <circle cx="24" cy="8" r="3" fill="#E8B4CB" opacity="0.6" />
//     <circle cx="40" cy="24" r="3" fill="#D4A5C7" opacity="0.6" />
//     <circle cx="24" cy="40" r="3" fill="#E8B4CB" opacity="0.6" />
//     <circle cx="8" cy="24" r="3" fill="#D4A5C7" opacity="0.6" />
//     <circle cx="35" cy="13" r="2" fill="#F5C6D4" opacity="0.7" />
//     <circle cx="35" cy="35" r="2" fill="#F5C6D4" opacity="0.7" />
//     <circle cx="13" cy="35" r="2" fill="#F5C6D4" opacity="0.7" />
//     <circle cx="13" cy="13" r="2" fill="#F5C6D4" opacity="0.7" />
//   </svg>
// );

export default function SeatingPage() {
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);

  // テーブルごとの淡い色設定
  const tableColors: { [key: string]: { bg: string; border: string; text: string } } = {
    'A': { bg: 'bg-red-100', border: 'border-red-300', text: 'text-red-800' },
    'B': { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-800' },
    'C': { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-800' },
    'D': { bg: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-800' },
    'E': { bg: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-800' },
    'F': { bg: 'bg-pink-100', border: 'border-pink-300', text: 'text-pink-800' },
    'G': { bg: 'bg-indigo-100', border: 'border-indigo-300', text: 'text-indigo-800' },
    'H': { bg: 'bg-orange-100', border: 'border-orange-300', text: 'text-orange-800' },
    'I': { bg: 'bg-teal-100', border: 'border-teal-300', text: 'text-teal-800' },
    'J': { bg: 'bg-cyan-100', border: 'border-cyan-300', text: 'text-cyan-800' },
    'K': { bg: 'bg-emerald-100', border: 'border-emerald-300', text: 'text-emerald-800' },
    'L': { bg: 'bg-lime-100', border: 'border-lime-300', text: 'text-lime-800' },
    'M': { bg: 'bg-rose-100', border: 'border-rose-300', text: 'text-rose-800' },
    'N': { bg: 'bg-violet-100', border: 'border-violet-300', text: 'text-violet-800' },
    'O': { bg: 'bg-amber-100', border: 'border-amber-300', text: 'text-amber-800' },
    'P': { bg: 'bg-sky-100', border: 'border-sky-300', text: 'text-sky-800' },
  };

  const mockGuests: Guest[] = [
    // テーブルA
    { id: 'A1', name: '柴田　修平　様',     nameEn: 'Shuhei Shibata',  relationship: '新郎友人', table: 'A', avatar: '/images/seating/guest-1.png', description: 'IBM' },
    { id: 'A2', name: '飯田　英之介　様',   nameEn: 'Einosuke Iida',   relationship: '新郎友人', table: 'A', avatar: '/images/seating/guest-2.png', description: 'IBM' },
    { id: 'A3', name: '大牟禮　ゆう仮　様', nameEn: 'Yu Omure',        relationship: '新郎友人', table: 'A', avatar: '/images/seating/guest-3.png', description: 'IBM' },
    { id: 'A4', name: '瀬尾　政隆　様',     nameEn: 'Masataka Seo',    relationship: '新郎友人', table: 'A', avatar: '/images/seating/guest-4.png', description: 'IBM' },
    { id: 'A5', name: '山崎　たける仮　様', nameEn: 'Takeru Yamazaki', relationship: '新郎友人', table: 'A', avatar: '/images/seating/guest-5.png', description: 'IBM' },
    { id: 'A6', name: '山本　りんな仮　様', nameEn: 'Rinna Yamamoto',  relationship: '新郎友人', table: 'A', avatar: '/images/seating/guest-6.png', description: 'IBM' },

    // テーブルB
    { id: 'B1', name: '平塚　啓太仮　様', nameEn: 'Keita Hiratsuka',  relationship: '新郎友人', table: 'B', avatar: '/images/seating/guest-8.png',  description: 'IBM' },
    { id: 'B2', name: '丸田　薫平　様',   nameEn: 'Kumpei Maruta',    relationship: '新郎友人', table: 'B', avatar: '/images/seating/guest-9.png',  description: 'IBM' },
    { id: 'B3', name: '中江　寛大　様',   nameEn: 'Kanta Nakae',      relationship: '新郎友人', table: 'B', avatar: '/images/seating/guest-10.png', description: 'IBM' },
    { id: 'B4', name: '勝又　穰太郎　様', nameEn: 'Jotaro Katsumata', relationship: '新郎友人', table: 'B', avatar: '/images/seating/guest-1.png',  description: 'IBM' },
    { id: 'B5', name: '橳島　拓朗仮　様', nameEn: 'Takuro Nudejima',  relationship: '新郎友人', table: 'B', avatar: '/images/seating/guest-3.png',  description: 'IBM' },

    // テーブルC
    { id: 'C1', name: '西　ありか　様',   nameEn: 'Arika Nishi',        relationship: '新婦友人', table: 'C', avatar: '/images/seating/guest-3.png', description: 'XXX' },
    { id: 'C2', name: '西澤　遼平　様',   nameEn: 'Ryohei Nishizawa',   relationship: '新婦友人', table: 'C', avatar: '/images/seating/guest-4.png', description: 'XXX' },
    { id: 'C3', name: '松本　昌大　様',   nameEn: 'Masahiro Matsumoto', relationship: '新婦友人', table: 'C', avatar: '/images/seating/guest-5.png', description: 'XXX' },
    { id: 'C4', name: '若菜　ひかり　様', nameEn: 'Hikari Wakana',      relationship: '新婦友人', table: 'C', avatar: '/images/seating/guest-6.png', description: 'XXX' },
    { id: 'C5', name: '石井　裕敬　様',   nameEn: 'Yasuaki Ishii',      relationship: '新婦友人', table: 'C', avatar: '/images/seating/guest-7.png', description: 'XXX' },

    // テーブルD
    { id: 'D1', name: '堀口　彩夏　様',   nameEn: 'Ayaka Horiguchi', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-2.png', description: 'XXX' },
    { id: 'D2', name: '山本　若菜　様',   nameEn: 'Wakana Yamamoto', relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-3.png', description: 'XXX' },
    { id: 'D3', name: '菊地　悠斗　様',   nameEn: 'Yuto Kikuchi',    relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-4.png', description: 'XXX' },
    { id: 'D4', name: '菊地　奈々恵　様', nameEn: 'Nanae Kikuchi',   relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-5.png', description: 'XXX' },
    { id: 'D5', name: '川上　真子　様',   nameEn: 'Mako Kawakami',   relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-6.png', description: 'XXX' },
    { id: 'D6', name: '須田　夏子　様',   nameEn: 'Natsuko Suda',    relationship: '新婦友人', table: 'D', avatar: '/images/seating/guest-7.png', description: 'XXX' },

    // テーブルE
    { id: 'E1', name: '池原　悠哉　様',    nameEn: 'Yuya Ikehara',    relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-9.png', description: 'RDL' },
    { id: 'E2', name: '井上　貫太郎　様', nameEn: 'Kantaro Inoue',   relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-2.png', description: 'RDL' },
    { id: 'E3', name: '内山　誠　様',      nameEn: 'Makoto Uchiyama', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-1.png', description: 'RDL' },
    { id: 'E4', name: '森口　章太　様',    nameEn: 'Shota Moriguchi', relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-2.png', description: 'RDL' },
    { id: 'E5', name: '皆川　優穂　様',    nameEn: 'Yuho Minakawa',   relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-3.png', description: 'RDL' },
    { id: 'E6', name: '斉藤　美咲　様',    nameEn: 'Misaki Saito',    relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-4.png', description: 'RDL' },
    { id: 'E7', name: '岡本　紗和　様',    nameEn: 'Sawa Okamoto',    relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-5.png', description: 'RDL' },
    { id: 'E8', name: '小宗　創　様',      nameEn: 'So Komune',       relationship: '新郎友人', table: 'E', avatar: '/images/seating/guest-5.png', description: 'RDL' },

    // テーブルF
    { id: 'F1', name: '渡邊　拓樹　様',   nameEn: 'Hiroki Watanabe',   relationship: '新郎友人', table: 'F', avatar: '/images/seating/guest-1.png', description: '麻布' },
    { id: 'F2', name: '渋谷　暁　様',     nameEn: 'Satoshi Shibuya',   relationship: '新郎友人', table: 'F', avatar: '/images/seating/guest-2.png', description: '麻布' },
    { id: 'F3', name: '栗木　春綱　様',   nameEn: 'Harutsuna Kuriki',  relationship: '新郎友人', table: 'F', avatar: '/images/seating/guest-3.png', description: '麻布' },
    { id: 'F4', name: '御代田　太一　様', nameEn: 'Taichi Miyoda',     relationship: '新郎友人', table: 'F', avatar: '/images/seating/guest-4.png', description: '麻布' },
    { id: 'F5', name: '寄木　勝理　様',   nameEn: 'Masataka Yoriki',   relationship: '新郎友人', table: 'F', avatar: '/images/seating/guest-5.png', description: '麻布' },
    { id: 'F6', name: '小林　弘明　様',   nameEn: 'Hiroaki Kobayashi', relationship: '新郎友人', table: 'F', avatar: '/images/seating/guest-6.png', description: '麻布' },

    // テーブルG
    { id: 'G1', name: '鈴木　丈浩　様',   nameEn: 'Takehiro Suzuki',    relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-5.png', description: '麻布' },
    { id: 'G2', name: '山下　樹　様',     nameEn: 'Tatsuki Yamashita',  relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-6.png', description: '麻布' },
    { id: 'G3', name: '萩原　貴利　様',   nameEn: 'Takatoshi Hagiwara', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-7.png', description: '麻布' },
    { id: 'G4', name: '小室　壮一朗　様', nameEn: 'Soichiro Komuro',    relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-8.png', description: '麻布' },
    { id: 'G5', name: '小笠原　世亜　様', nameEn: 'Seia Ogasawara',     relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-9.png', description: '麻布' },
    { id: 'G6', name: '中村　健　様',     nameEn: 'Ken Nakamura',       relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-1.png', description: '麻布' },
    { id: 'G7', name: '重松　秀樹仮　様',  nameEn: 'Hiedki Shigematsu', relationship: '新郎友人', table: 'G', avatar: '/images/seating/guest-1.png', description: '高校時代の塾の友人' },

    // テーブルH
    { id: 'H1', name: '中村　未來　様',   nameEn: 'Miku Nakamura',   relationship: '新婦友人', table: 'H', avatar: '/images/seating/guest-6.png', description: 'XXX' },
    { id: 'H2', name: '重政　舞子　様',   nameEn: 'Maiko Shigemasa', relationship: '新婦友人', table: 'H', avatar: '/images/seating/guest-7.png', description: 'XXX' },
    { id: 'H3', name: '丸嵜　友梨子　様', nameEn: 'Yuriko Marusaki', relationship: '新婦友人', table: 'H', avatar: '/images/seating/guest-8.png', description: 'XXX' },
    { id: 'H4', name: '搗本　愛美　様',   nameEn: 'Ami Tsukimoto',   relationship: '新婦友人', table: 'H', avatar: '/images/seating/guest-9.png', description: 'XXX' },

    // テーブルI
    { id: 'I1', name: '佐藤　由莉　様', nameEn: 'Yuri Sato',     relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-9.png', description: 'XXX' },
    { id: 'I2', name: '日高　杏梨　様', nameEn: 'Anri Hidaka',   relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-1.png', description: 'XXX' },
    { id: 'I3', name: '大川　詩穂　様', nameEn: 'Shiho Okawa',   relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-1.png', description: 'XXX' },
    { id: 'I4', name: '櫻井　美和　様', nameEn: 'Miwa Sakurai',  relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-2.png', description: 'XXX' },
    { id: 'I5', name: '添野　紘生　様', nameEn: 'Hiroki Soeno',  relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-3.png', description: 'XXX' },
    { id: 'I6', name: '前間　亮佑　様', nameEn: 'Ryosuke Maema', relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-4.png', description: 'XXX' },
    { id: 'I7', name: '大矢　純輝　様', nameEn: 'Junki Ohya',    relationship: '新婦友人', table: 'I', avatar: '/images/seating/guest-5.png', description: 'XXX' },

    // テーブルJ
    { id: 'J1', name: '後藤　英里香　様', nameEn: 'Erika Goto',       relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-7.png', description: 'XXX' },
    { id: 'J2', name: '長坂　楓　様',     nameEn: 'Kaede Nagasaka',   relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-8.png', description: 'XXX' },
    { id: 'J3', name: '小島　東悟　様',   nameEn: 'Togo Kojima',      relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-9.png', description: 'XXX' },
    { id: 'J4', name: '齊藤　圭　様',     nameEn: 'Kei Saito',        relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-1.png', description: 'XXX' },
    { id: 'J5', name: '田丸　明照　様',   nameEn: 'Yoshinori Tamaru', relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-2.png', description: 'XXX' },
    { id: 'J6', name: '森　祐大　様',     nameEn: 'Yudai Mori',       relationship: '新郎友人', table: 'J', avatar: '/images/seating/guest-3.png', description: 'XXX' },

    // テーブルK
    { id: 'K1', name: '波多野　楓子　様', nameEn: 'Fuko Hatano',   relationship: '新郎親族', table: 'K', avatar: '/images/seating/guest-5.png', description: '可愛い姪っ子' },
    { id: 'K2', name: '波多野　卓磨　様', nameEn: 'Takuma Hatano', relationship: '新郎親族', table: 'K', avatar: '/images/seating/guest-6.png', description: '人生の先輩' },
    { id: 'K3', name: '波多野　桐子　様', nameEn: 'Kiriko Hatano', relationship: '新郎家族', table: 'K', avatar: '/images/seating/guest-7.png', description: '姉' },
    { id: 'K4', name: '菅野　恵子　様',   nameEn: 'Keiko Sugano',  relationship: '新郎家族', table: 'K', avatar: '/images/seating/guest-8.png', description: '母' },
    { id: 'K5', name: '菅野　幸夫　様',   nameEn: 'Yukio Sugano',  relationship: '新郎家族', table: 'K', avatar: '/images/seating/guest-9.png', description: '父' },

    // テーブルL
    { id: 'L1', name: 'ビタモン　7　様',  nameEn: 'Manabu Sakurai', relationship: '新婦友人', table: 'L', avatar: '/images/seating/guest-9.png', description: 'XXX' },
    { id: 'L2', name: 'ビタモン　8　様',  nameEn: 'Naomi Sugiyama', relationship: '新婦友人', table: 'L', avatar: '/images/seating/guest-10.png', description: 'XXX' },
    { id: 'L3', name: 'ビタモン　9　様',  nameEn: 'Masashi Sekiguchi', relationship: '新婦友人', table: 'L', avatar: '/images/seating/guest-1.png', description: 'XXX' },
    { id: 'L4', name: 'ビタモン　10　様', nameEn: 'Sachiko Otsuka', relationship: '新婦友人', table: 'L', avatar: '/images/seating/guest-2.png', description: 'XXX' },
    { id: 'L5', name: 'ビタモン　11　様', nameEn: 'Ryo Mizuno', relationship: '新婦友人', table: 'L', avatar: '/images/seating/guest-3.png', description: 'XXX' },
    { id: 'L6', name: 'ビタモン　12　様', nameEn: 'Megumi Kaneko', relationship: '新婦友人', table: 'L', avatar: '/images/seating/guest-4.png', description: 'XXX' },
 
    // テーブルM
    { id: 'M1', name: 'ビタモン　1　様', nameEn: 'Susumu Hirano', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-1.png', description: 'XXX' },
    { id: 'M2', name: 'ビタモン　2　様', nameEn: 'Emi Matsuda', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-2.png', description: 'XXX' },
    { id: 'M3', name: 'ビタモン　3　様', nameEn: 'Tadashi Yasuda', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-3.png', description: 'XXX' },
    { id: 'M4', name: 'ビタモン　4　様', nameEn: 'Masami Hori', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-4.png', description: 'XXX' },
    { id: 'M5', name: 'ビタモン　5　様', nameEn: 'Takashi Kawaguchi', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-5.png', description: 'XXX' },
    { id: 'M6', name: 'ビタモン　6　様', nameEn: 'Yuka Akiyama', relationship: '新婦友人', table: 'M', avatar: '/images/seating/guest-6.png', description: 'XXX' },

    // テーブルN
    { id: 'N1', name: '専門　A　様', nameEn: 'ー', relationship: '新婦友人', table: 'N', avatar: '/images/seating/guest-3.png', description: 'ー' },
    { id: 'N2', name: '専門　B　様', nameEn: 'ー', relationship: '新婦友人', table: 'N', avatar: '/images/seating/guest-4.png', description: 'ー' },
    { id: 'N3', name: '専門　C　様', nameEn: 'ー', relationship: '新婦友人', table: 'N', avatar: '/images/seating/guest-5.png', description: 'ー' },
    { id: 'N4', name: '専門　D　様', nameEn: 'ー', relationship: '新婦友人', table: 'N', avatar: '/images/seating/guest-6.png', description: 'ー' },
    { id: 'N5', name: '鈴木　まりん　様', nameEn: 'Marin Suzuki', relationship: '新婦友人', table: 'N', avatar: '/images/seating/guest-7.png', description: 'ー' },
    { id: 'N6', name: '中山　りこ　様', nameEn: 'Riko Nakayama', relationship: '新婦友人', table: 'N', avatar: '/images/seating/guest-8.png', description: 'ー' },
    { id: 'N7', name: 'XXX　あやこ　様', nameEn: 'Ayako', relationship: '新婦友人', table: 'N', avatar: '/images/seating/guest-8.png', description: 'ー' },

    // テーブルO
    { id: 'O1', name: '津田　実咲　様',   nameEn: 'Misaki Tsuda',   relationship: '新婦親族', table: 'O', avatar: '/images/seating/guest-7.png', description: 'XXX' },
    { id: 'O2', name: '津田　凌佑　様',   nameEn: 'Ryosuke Tsuda',  relationship: '新婦親族', table: 'O', avatar: '/images/seating/guest-8.png', description: 'XXX' },
    { id: 'O3', name: '津田　彩花里　様', nameEn: 'Akari Tsuda',    relationship: '新婦親族', table: 'O', avatar: '/images/seating/guest-9.png', description: 'XXX' },
    { id: 'O4', name: '津田　光茉里　様', nameEn: 'Himari Tsuda',   relationship: '新婦親族', table: 'O', avatar: '/images/seating/guest-1.png', description: 'XXX' },
    { id: 'O5', name: '津田　駿一　様',   nameEn: 'Shunichi Tsuda', relationship: '新婦家族', table: 'O', avatar: '/images/seating/guest-1.png', description: 'XXX' },
    { id: 'O6', name: '津田　あづさ　様', nameEn: 'Azusa Tsuda',    relationship: '新婦親族', table: 'O', avatar: '/images/seating/guest-2.png', description: 'XXX' },

    // テーブルP
    { id: 'P1', name: '平井　義明　様',   nameEn: 'Yoshiaki Hirai', relationship: '新婦親族', table: 'P', avatar: '/images/seating/guest-5.png', description: 'XXX' },
    { id: 'P2', name: '平井　湖雪　様',   nameEn: 'Koyuki Hirai',   relationship: '新婦親族', table: 'P', avatar: '/images/seating/guest-6.png', description: 'XXX' },
    { id: 'P3', name: '平井　真莉恵　様', nameEn: 'Marie Hirai',    relationship: '新婦家族', table: 'P', avatar: '/images/seating/guest-7.png', description: 'XXX' },
    { id: 'P4', name: '平井　暁斗　様',   nameEn: 'Akito Hirai',    relationship: '新婦親族', table: 'P', avatar: '/images/seating/guest-8.png', description: 'XXX' },
    { id: 'P5', name: '津田　仁　様',     nameEn: 'Hitoshi Tsuda',  relationship: '新婦家族', table: 'P', avatar: '/images/seating/guest-9.png', description: 'XXX' },
    { id: 'P6', name: '津田　三恵子　様', nameEn: 'Mieko Tsuda',    relationship: '新婦親族', table: 'P', avatar: '/images/seating/guest-10.png', description: 'XXX' },
  ];

  // 新郎新婦席データ（左の真ん中に配置、見切れないように調整）
  const brideGroomTable = {
    id: 'BG',
    name: '新郎新婦席（高砂席）',
    guests: [
      { id: 'BG1', name: '新郎 颯人', nameEn: 'Hayato', relationship: '新郎', table: 'BG', avatar: '/images/seating/groom.png', description: '今日の主役' },
      { id: 'BG2', name: '新婦 瑛理子', nameEn: 'Eriko', relationship: '新婦', table: 'BG', avatar: '/images/seating/bride.png', description: '今日の主役' }
    ],
    position: { x: 0, y: 45 }
  };

  // テーブル配置データ（90度回転、新郎新婦席を左の真ん中に配置）
  const tables: Table[] = [
    // 左列 - D, C, B, A
    { id: 'D', name: 'テーブルD', guests: mockGuests.filter(g => g.table === 'D'), position: { x:  7, y: 0 } },
    { id: 'C', name: 'テーブルC', guests: mockGuests.filter(g => g.table === 'C'), position: { x:  7, y: 17 } },
    { id: 'B', name: 'テーブルB', guests: mockGuests.filter(g => g.table === 'B'), position: { x:  7, y: 68 } },
    { id: 'A', name: 'テーブルA', guests: mockGuests.filter(g => g.table === 'A'), position: { x:  7, y: 85 } },
    
    // 左中列 - H, G
    { id: 'H', name: 'テーブルH', guests: mockGuests.filter(g => g.table === 'H'), position: { x: 23, y: 34 } },
    { id: 'G', name: 'テーブルG', guests: mockGuests.filter(g => g.table === 'G'), position: { x: 23, y: 51 } },
    
    // 右中列 - J, I, F, E
    { id: 'J', name: 'テーブルJ', guests: mockGuests.filter(g => g.table === 'J'), position: { x: 39, y: 0 } },
    { id: 'I', name: 'テーブルI', guests: mockGuests.filter(g => g.table === 'I'), position: { x: 39, y: 17 } },
    { id: 'F', name: 'テーブルF', guests: mockGuests.filter(g => g.table === 'F'), position: { x: 39, y: 68 } },
    { id: 'E', name: 'テーブルE', guests: mockGuests.filter(g => g.table === 'E'), position: { x: 39, y: 85 } },
    
    // N, M
    { id: 'N', name: 'テーブルN', guests: mockGuests.filter(g => g.table === 'N'), position: { x: 55, y: 34 } },
    { id: 'M', name: 'テーブルM', guests: mockGuests.filter(g => g.table === 'M'), position: { x: 55, y: 51 } },

    // 右列 - P, O, L, K
    { id: 'P', name: 'テーブルP', guests: mockGuests.filter(g => g.table === 'P'), position: { x: 71, y: 0 } },
    { id: 'O', name: 'テーブルO', guests: mockGuests.filter(g => g.table === 'O'), position: { x: 71, y: 17 } },
    { id: 'L', name: 'テーブルL', guests: mockGuests.filter(g => g.table === 'L'), position: { x: 71, y: 68 } },
    { id: 'K', name: 'テーブルK', guests: mockGuests.filter(g => g.table === 'K'), position: { x: 71, y: 85 } },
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

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* ヘッダー */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          {/* モバイル用レイアウト */}
          <div className="block sm:hidden mb-6">
            <div className="text-center mb-4">
              <p className="text-xs text-gray-600 mb-1">結婚披露宴列席者御席次表</p>
              <div className="flex justify-center items-center space-x-4 text-xs text-gray-600">
                <span>菅野家</span>
                <span>津田家</span>
              </div>
            </div>
            
            <div className="flex items-center justify-center mb-4">
              <Image
                src="/images/seating/新郎新婦_イラスト_フリー.png"
                alt="新郎新婦イラスト"
                width={80}
                height={100}
                className="object-contain"
              />
            </div>

            <div className="text-center mb-2">
              <div className="font-serif text-base">
                <span className="mr-6">Hayato</span>
                <span>Eriko</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-600">2025.12.06</p>
              <p className="text-xs text-gray-600">於 アプローズスクエア 東京迎賓館</p>
            </div>
          </div>

          {/* デスクトップ用レイアウト */}
          <div className="hidden sm:flex items-center justify-center mb-8">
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
          className="rounded-3xl p-2 sm:p-12 shadow-xl border border-sage/20 relative"
          style={{ background: '#F7F5F3' }}
        >
          {/* モバイル用説明テキスト */}
          <div className="block sm:hidden text-center mb-4">
            <p className="text-xs text-gray-600">横にスクロールして全体をご覧ください</p>
          </div>

          {/* 会場レイアウト */}
          <div className="relative mb-6 sm:mb-12 overflow-x-auto overflow-y-hidden">
            <div className="w-[900px] h-[1000px] sm:w-full sm:h-[1000px] relative mx-auto">
            {/* 新郎新婦席 - 細長い高砂席と左に名前 */}
            <div className="absolute z-10 flex items-center"
              style={{ 
                left: `${brideGroomTable.position.x}%`, 
                top: `${brideGroomTable.position.y}%`, 
                transform: 'translate(0%, -50%)'
              }}
            >
              {/* 左側：名前（横書き縦並び） */}
              <div className="mr-2 text-accent font-bold text-xs leading-tight text-center">
                <div className="mb-8">瑛理子</div>
                <div>颯人</div>
              </div>
              
              {/* 右側：細長い高砂席（縦書き） */}
              <div
                className="bg-gradient-to-b from-primary/30 to-sage/30 rounded-lg border-2 border-primary/20 flex flex-col items-center justify-center"
                style={{ 
                  width: '30px',
                  height: '200px',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright'
                }}
              >
                <div className="text-accent font-bold text-xs leading-none tracking-wide">
                  高砂
                </div>
              </div>
            </div>
            {tables.map((table) => (
              <motion.div
                key={table.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
                className="absolute"
                style={{
                  left: `${table.position.x}%`,
                  top: `${table.position.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                {/* テーブル（中央にテーブル番号、左右に参列者名 - 全て右揃え） */}
                <div className="relative flex items-start justify-center">
                  {/* 左列（偶数インデックス） */}
                  <div className="space-y-1 text-right mr-3">
                    {table.guests.filter((_, index) => index % 2 === 0).map((guest) => (
                      <div
                        key={guest.id}
                        className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded transition-all duration-200 text-right min-w-[90px]"
                        onClick={() => setSelectedGuest(guest)}
                      >
                        <p className="text-gray-800 font-medium text-xs leading-tight text-right">{guest.name}</p>
                      </div>
                    ))}
                  </div>
                  
                  {/* テーブル番号（中央） */}
                  <div className="w-8 h-8 bg-white rounded-full shadow-lg border-2 border-gray-300 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200 flex-shrink-0">
                    <span className="font-serif text-sm font-bold text-gray-800">{table.id}</span>
                  </div>
                  
                  {/* 右列（奇数インデックス） */}
                  <div className="space-y-1 text-right ml-3">
                    {table.guests.filter((_, index) => index % 2 === 1).map((guest) => (
                      <div
                        key={guest.id}
                        className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded transition-all duration-200 text-right min-w-[90px]"
                        onClick={() => setSelectedGuest(guest)}
                      >
                        <p className="text-gray-800 font-medium text-xs leading-tight text-right">{guest.name}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))
            }
            </div>
          </div>

          {/* フッター */}
          <div className="text-center text-xs sm:text-sm text-gray-600 px-2">
            <p>御席の不順 ご芳名に誤字がございましたら深くお詫び申し上げます</p>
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