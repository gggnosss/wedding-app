'use client';

import { motion } from 'framer-motion';
import { Users, Crown, MapPin } from 'lucide-react';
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

export default function SeatingPage() {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);

  const mockGuests: Guest[] = [
    // テーブルA (友人テーブル)
    { id: 'A1', name: '田中 太郎', nameEn: 'Taro Tanaka', relationship: '友人', table: 'A', avatar: '/images/seating/guest-1.png', description: '大学時代からの親友' },
    { id: 'A2', name: '佐藤 花子', nameEn: 'Hanako Sato', relationship: '友人', table: 'A', avatar: '/images/seating/guest-2.png', description: '同じサークルで活動した仲間' },
    { id: 'A3', name: '山田 次郎', nameEn: 'Jiro Yamada', relationship: '友人', table: 'A', avatar: '/images/seating/guest-3.png', description: '高校時代の同級生' },
    { id: 'A4', name: '伊藤 美優', nameEn: 'Miyu Ito', relationship: '友人', table: 'A', avatar: '/images/seating/guest-4.png', description: '旅行仲間' },
    { id: 'A5', name: '小川 正人', nameEn: 'Masato Ogawa', relationship: '友人', table: 'A', avatar: '/images/seating/guest-5.png', description: '部活の同期' },
    { id: 'A6', name: '森 麻衣', nameEn: 'Mai Mori', relationship: '友人', table: 'A', avatar: '/images/seating/guest-6.png', description: '留学時代の友人' },
    { id: 'A7', name: '加藤 健', nameEn: 'Ken Kato', relationship: '友人', table: 'A', avatar: '/images/seating/guest-7.png', description: 'バンド仲間' },
    
    // テーブルB (友人テーブル)
    { id: 'B1', name: '鈴木 一郎', nameEn: 'Ichiro Suzuki', relationship: '友人', table: 'B', avatar: '/images/seating/guest-8.png', description: '中学時代の友人' },
    { id: 'B2', name: '高橋 美咲', nameEn: 'Misaki Takahashi', relationship: '友人', table: 'B', avatar: '/images/seating/guest-9.png', description: 'アルバイト仲間' },
    { id: 'B3', name: '中村 健太', nameEn: 'Kenta Nakamura', relationship: '友人', table: 'B', avatar: '/images/seating/guest-10.png', description: 'ゲーム仲間' },
    { id: 'B4', name: '吉田 愛子', nameEn: 'Aiko Yoshida', relationship: '友人', table: 'B', avatar: '/images/seating/guest-1.png', description: 'ダンス仲間' },
    { id: 'B5', name: '渡辺 大輔', nameEn: 'Daisuke Watanabe', relationship: '友人', table: 'B', avatar: '/images/seating/guest-2.png', description: 'スポーツ仲間' },
    { id: 'B6', name: '松本 里奈', nameEn: 'Rina Matsumoto', relationship: '友人', table: 'B', avatar: '/images/seating/guest-3.png', description: '料理教室の友人' },
    { id: 'B7', name: '池田 修', nameEn: 'Osamu Ikeda', relationship: '友人', table: 'B', avatar: '/images/seating/guest-4.png', description: '映画仲間' },
    
    // テーブルC (新郎家族)
    { id: 'C1', name: '鈴木 正雄', nameEn: 'Masao Suzuki', relationship: '家族', table: 'C', isVip: true, avatar: '/images/seating/guest-5.png', description: '新郎の父' },
    { id: 'C2', name: '鈴木 美代子', nameEn: 'Miyoko Suzuki', relationship: '家族', table: 'C', isVip: true, avatar: '/images/seating/guest-6.png', description: '新郎の母' },
    { id: 'C3', name: '鈴木 達也', nameEn: 'Tatsuya Suzuki', relationship: '家族', table: 'C', isVip: true, avatar: '/images/seating/guest-7.png', description: '新郎の兄' },
    { id: 'C4', name: '鈴木 千春', nameEn: 'Chiharu Suzuki', relationship: '家族', table: 'C', isVip: true, avatar: '/images/seating/guest-8.png', description: '新郎の義姉' },
    { id: 'C5', name: '鈴木 翔太', nameEn: 'Shota Suzuki', relationship: '家族', table: 'C', isVip: true, avatar: '/images/seating/guest-9.png', description: '新郎の甥' },
    { id: 'C6', name: '鈴木 栄一', nameEn: 'Eiichi Suzuki', relationship: '家族', table: 'C', isVip: true, avatar: '/images/seating/guest-10.png', description: '新郎の叔父' },
    { id: 'C7', name: '鈴木 良子', nameEn: 'Yoshiko Suzuki', relationship: '家族', table: 'C', isVip: true, avatar: '/images/seating/guest-1.png', description: '新郎の叔母' },
    
    // テーブルD (新婦家族)
    { id: 'D1', name: '山田 隆志', nameEn: 'Takashi Yamada', relationship: '家族', table: 'D', isVip: true, avatar: '/images/seating/guest-2.png', description: '新婦の父' },
    { id: 'D2', name: '山田 恵子', nameEn: 'Keiko Yamada', relationship: '家族', table: 'D', isVip: true, avatar: '/images/seating/guest-3.png', description: '新婦の母' },
    { id: 'D3', name: '山田 愛', nameEn: 'Ai Yamada', relationship: '家族', table: 'D', isVip: true, avatar: '/images/seating/guest-4.png', description: '新婦の妹' },
    { id: 'D4', name: '山田 宏', nameEn: 'Hiroshi Yamada', relationship: '家族', table: 'D', isVip: true, avatar: '/images/seating/guest-5.png', description: '新婦の弟' },
    { id: 'D5', name: '田村 一郎', nameEn: 'Ichiro Tamura', relationship: '家族', table: 'D', isVip: true, avatar: '/images/seating/guest-6.png', description: '新婦の祖父' },
    { id: 'D6', name: '田村 花江', nameEn: 'Hanae Tamura', relationship: '家族', table: 'D', isVip: true, avatar: '/images/seating/guest-7.png', description: '新婦の祖母' },
    { id: 'D7', name: '石井 雅子', nameEn: 'Masako Ishii', relationship: '家族', table: 'D', isVip: true, avatar: '/images/seating/guest-8.png', description: '新婦の叔母' },
    
    // テーブルE (同僚テーブル)
    { id: 'E1', name: '藤田 雄一', nameEn: 'Yuichi Fujita', relationship: '同僚', table: 'E', avatar: '/images/seating/guest-9.png', description: 'プロジェクトマネージャー' },
    { id: 'E2', name: '橋本 真理', nameEn: 'Mari Hashimoto', relationship: '同僚', table: 'E', avatar: '/images/seating/guest-10.png', description: 'デザイナー' },
    { id: 'E3', name: '斎藤 光男', nameEn: 'Mitsuo Saito', relationship: '同僚', table: 'E', avatar: '/images/seating/guest-1.png', description: 'エンジニア' },
    { id: 'E4', name: '前田 由美', nameEn: 'Yumi Maeda', relationship: '同僚', table: 'E', avatar: '/images/seating/guest-2.png', description: 'マーケティング' },
    { id: 'E5', name: '岡田 博', nameEn: 'Hiroshi Okada', relationship: '同僚', table: 'E', avatar: '/images/seating/guest-3.png', description: 'セールス' },
    { id: 'E6', name: '清水 香織', nameEn: 'Kaori Shimizu', relationship: '同僚', table: 'E', avatar: '/images/seating/guest-4.png', description: '人事' },
    { id: 'E7', name: '三浦 学', nameEn: 'Manabu Miura', relationship: '同僚', table: 'E', avatar: '/images/seating/guest-5.png', description: '経理' },
    
    // テーブルF (同僚テーブル)
    { id: 'F1', name: '西川 智子', nameEn: 'Tomoko Nishikawa', relationship: '同僚', table: 'F', avatar: '/images/seating/guest-6.png', description: 'ディレクター' },
    { id: 'F2', name: '村上 誠', nameEn: 'Makoto Murakami', relationship: '同僚', table: 'F', avatar: '/images/seating/guest-7.png', description: 'アナリスト' },
    { id: 'F3', name: '小林 恵', nameEn: 'Megumi Kobayashi', relationship: '同僚', table: 'F', avatar: '/images/seating/guest-8.png', description: 'UI/UXデザイナー' },
    { id: 'F4', name: '坂本 拓也', nameEn: 'Takuya Sakamoto', relationship: '同僚', table: 'F', avatar: '/images/seating/guest-9.png', description: 'システムエンジニア' },
    { id: 'F5', name: '野口 理恵', nameEn: 'Rie Noguchi', relationship: '同僚', table: 'F', avatar: '/images/seating/guest-10.png', description: 'プロダクトマネージャー' },
    { id: 'F6', name: '宮本 和彦', nameEn: 'Kazuhiko Miyamoto', relationship: '同僚', table: 'F', avatar: '/images/seating/guest-1.png', description: 'データサイエンティスト' },
    { id: 'F7', name: '久保 奈美', nameEn: 'Nami Kubo', relationship: '同僚', table: 'F', avatar: '/images/seating/guest-2.png', description: '品質管理' },
    
    // テーブルG (友人テーブル)
    { id: 'G1', name: '長谷川 純', nameEn: 'Jun Hasegawa', relationship: '友人', table: 'G', avatar: '/images/seating/guest-3.png', description: 'カメラ仲間' },
    { id: 'G2', name: '新井 みどり', nameEn: 'Midori Arai', relationship: '友人', table: 'G', avatar: '/images/seating/guest-4.png', description: 'ヨガ仲間' },
    { id: 'G3', name: '谷口 隆', nameEn: 'Takashi Taniguchi', relationship: '友人', table: 'G', avatar: '/images/seating/guest-5.png', description: '登山仲間' },
    { id: 'G4', name: '青木 沙織', nameEn: 'Saori Aoki', relationship: '友人', table: 'G', avatar: '/images/seating/guest-6.png', description: '読書会の友人' },
    { id: 'G5', name: '原田 浩二', nameEn: 'Koji Harada', relationship: '友人', table: 'G', avatar: '/images/seating/guest-7.png', description: 'ゴルフ仲間' },
    { id: 'G6', name: '木村 彩', nameEn: 'Aya Kimura', relationship: '友人', table: 'G', avatar: '/images/seating/guest-8.png', description: 'テニス仲間' },
    { id: 'G7', name: '内田 康雄', nameEn: 'Yasuo Uchida', relationship: '友人', table: 'G', avatar: '/images/seating/guest-9.png', description: 'ランニング仲間' },
    
    // テーブルH (友人テーブル)
    { id: 'H1', name: '福田 美紀', nameEn: 'Miki Fukuda', relationship: '友人', table: 'H', avatar: '/images/seating/guest-10.png', description: 'ピアノ教室の友人' },
    { id: 'H2', name: '大野 剛', nameEn: 'Tsuyoshi Ono', relationship: '友人', table: 'H', avatar: '/images/seating/guest-1.png', description: 'ジム仲間' },
    { id: 'H3', name: '石川 優花', nameEn: 'Yuka Ishikawa', relationship: '友人', table: 'H', avatar: '/images/seating/guest-2.png', description: '美術館仲間' },
    { id: 'H4', name: '山本 勇', nameEn: 'Isamu Yamamoto', relationship: '友人', table: 'H', avatar: '/images/seating/guest-3.png', description: 'スキー仲間' },
    { id: 'H5', name: '井上 文子', nameEn: 'Fumiko Inoue', relationship: '友人', table: 'H', avatar: '/images/seating/guest-4.png', description: '園芸仲間' },
    { id: 'H6', name: '森川 太一', nameEn: 'Taichi Morikawa', relationship: '友人', table: 'H', avatar: '/images/seating/guest-5.png', description: 'サイクリング仲間' },
    { id: 'H7', name: '古川 典子', nameEn: 'Noriko Furukawa', relationship: '友人', table: 'H', avatar: '/images/seating/guest-6.png', description: 'ボランティア仲間' },
    
    // テーブルI
    { id: 'I1', name: '横山 和也', nameEn: 'Kazuya Yokoyama', relationship: '友人', table: 'I', avatar: '/images/seating/guest-7.png', description: 'サッカー仲間' },
    { id: 'I2', name: '平野 紘子', nameEn: 'Hiroko Hirano', relationship: '友人', table: 'I', avatar: '/images/seating/guest-8.png', description: '英会話教室の友人' },
    { id: 'I3', name: '松田 健', nameEn: 'Ken Matsuda', relationship: '友人', table: 'I', avatar: '/images/seating/guest-9.png', description: '釣り仲間' },
    { id: 'I4', name: '安田 江里', nameEn: 'Eri Yasuda', relationship: '友人', table: 'I', avatar: '/images/seating/guest-10.png', description: 'カフェ巡り仲間' },
    { id: 'I5', name: '堀 信夫', nameEn: 'Nobuo Hori', relationship: '友人', table: 'I', avatar: '/images/seating/guest-1.png', description: 'バスケ仲間' },
    { id: 'I6', name: '川口 舞', nameEn: 'Mai Kawaguchi', relationship: '友人', table: 'I', avatar: '/images/seating/guest-2.png', description: 'アート仲間' },
    { id: 'I7', name: '秋山 明', nameEn: 'Akira Akiyama', relationship: '友人', table: 'I', avatar: '/images/seating/guest-3.png', description: '温泉仲間' },
    
    // テーブルJ
    { id: 'J1', name: '永井 智美', nameEn: 'Tomomi Nagai', relationship: '友人', table: 'J', avatar: '/images/seating/guest-4.png', description: 'フラワーアレンジメント仲間' },
    { id: 'J2', name: '片山 俊介', nameEn: 'Shunsuke Katayama', relationship: '友人', table: 'J', avatar: '/images/seating/guest-5.png', description: '野球仲間' },
    { id: 'J3', name: '桜井 美香', nameEn: 'Mika Sakurai', relationship: '友人', table: 'J', avatar: '/images/seating/guest-6.png', description: 'コーヒー仲間' },
    { id: 'J4', name: '杉山 直人', nameEn: 'Naoto Sugiyama', relationship: '友人', table: 'J', avatar: '/images/seating/guest-7.png', description: '車仲間' },
    { id: 'J5', name: '関口 裕子', nameEn: 'Yuko Sekiguchi', relationship: '友人', table: 'J', avatar: '/images/seating/guest-8.png', description: 'ワイン仲間' },
    { id: 'J6', name: '大塚 亮', nameEn: 'Ryo Otsuka', relationship: '友人', table: 'J', avatar: '/images/seating/guest-9.png', description: '麻雀仲間' },
    { id: 'J7', name: '水野 千恵', nameEn: 'Chie Mizuno', relationship: '友人', table: 'J', avatar: '/images/seating/guest-10.png', description: 'パン作り仲間' },
    
    // テーブルK
    { id: 'K1', name: '金子 哲也', nameEn: 'Tetsuya Kaneko', relationship: '友人', table: 'K', avatar: '/images/seating/guest-1.png', description: 'キャンプ仲間' },
    { id: 'K2', name: '近藤 雅美', nameEn: 'Masami Kondo', relationship: '友人', table: 'K', avatar: '/images/seating/guest-2.png', description: 'ダイビング仲間' },
    { id: 'K3', name: '後藤 進', nameEn: 'Susumu Goto', relationship: '友人', table: 'K', avatar: '/images/seating/guest-3.png', description: '将棋仲間' },
    { id: 'K4', name: '小島 美穂', nameEn: 'Miho Kojima', relationship: '友人', table: 'K', avatar: '/images/seating/guest-4.png', description: 'ハイキング仲間' },
    { id: 'K5', name: '上田 雅彦', nameEn: 'Masahiko Ueda', relationship: '友人', table: 'K', avatar: '/images/seating/guest-5.png', description: 'お酒仲間' },
    { id: 'K6', name: '菊地 良子', nameEn: 'Ryoko Kikuchi', relationship: '友人', table: 'K', avatar: '/images/seating/guest-6.png', description: '着物仲間' },
    { id: 'K7', name: '竹内 成', nameEn: 'Naru Takeuchi', relationship: '友人', table: 'K', avatar: '/images/seating/guest-7.png', description: 'ボウリング仲間' },
    
    // テーブルL
    { id: 'L1', name: '山口 聡', nameEn: 'Satoshi Yamaguchi', relationship: '友人', table: 'L', avatar: '/images/seating/guest-8.png', description: 'カラオケ仲間' },
    { id: 'L2', name: '飯田 桜', nameEn: 'Sakura Iida', relationship: '友人', table: 'L', avatar: '/images/seating/guest-9.png', description: 'バドミントン仲間' },
    { id: 'L3', name: '佐々木 豊', nameEn: 'Yutaka Sasaki', relationship: '友人', table: 'L', avatar: '/images/seating/guest-10.png', description: 'ビリヤード仲間' },
    { id: 'L4', name: '中島 亜由美', nameEn: 'Ayumi Nakajima', relationship: '友人', table: 'L', avatar: '/images/seating/guest-1.png', description: 'ネイル仲間' },
    { id: 'L5', name: '野村 次郎', nameEn: 'Jiro Nomura', relationship: '友人', table: 'L', avatar: '/images/seating/guest-2.png', description: 'グルメ仲間' },
    { id: 'L6', name: '河野 恵子', nameEn: 'Keiko Kawano', relationship: '友人', table: 'L', avatar: '/images/seating/guest-3.png', description: 'ペット仲間' },
    { id: 'L7', name: '岩田 拓', nameEn: 'Taku Iwata', relationship: '友人', table: 'L', avatar: '/images/seating/guest-4.png', description: 'ゲーム仲間' },
    
    // テーブルM
    { id: 'M1', name: '本田 祐介', nameEn: 'Yusuke Honda', relationship: '友人', table: 'M', avatar: '/images/seating/guest-5.png', description: '旅行仲間' },
    { id: 'M2', name: '白石 みゆき', nameEn: 'Miyuki Shiraishi', relationship: '友人', table: 'M', avatar: '/images/seating/guest-6.png', description: 'ショッピング仲間' },
    { id: 'M3', name: '島田 剛志', nameEn: 'Takeshi Shimada', relationship: '友人', table: 'M', avatar: '/images/seating/guest-7.png', description: 'ドライブ仲間' },
    { id: 'M4', name: '遠藤 かおり', nameEn: 'Kaori Endo', relationship: '友人', table: 'M', avatar: '/images/seating/guest-8.png', description: 'スパ仲間' },
    { id: 'M5', name: '酒井 大樹', nameEn: 'Daiki Sakai', relationship: '友人', table: 'M', avatar: '/images/seating/guest-9.png', description: 'ライブ仲間' },
    { id: 'M6', name: '田口 真由美', nameEn: 'Mayumi Taguchi', relationship: '友人', table: 'M', avatar: '/images/seating/guest-10.png', description: '映画仲間' },
    { id: 'M7', name: '林 敏明', nameEn: 'Toshiaki Hayashi', relationship: '友人', table: 'M', avatar: '/images/seating/guest-1.png', description: '散歩仲間' },
    
    // テーブルN
    { id: 'N1', name: '星野 智', nameEn: 'Satoshi Hoshino', relationship: '友人', table: 'N', avatar: '/images/seating/guest-2.png', description: 'ファッション仲間' },
    { id: 'N2', name: '増田 弘子', nameEn: 'Hiroko Masuda', relationship: '友人', table: 'N', avatar: '/images/seating/guest-3.png', description: 'エクササイズ仲間' },
    { id: 'N3', name: '北村 勝', nameEn: 'Masaru Kitamura', relationship: '友人', table: 'N', avatar: '/images/seating/guest-4.png', description: 'クイズ仲間' },
    { id: 'N4', name: '平田 さゆり', nameEn: 'Sayuri Hirata', relationship: '友人', table: 'N', avatar: '/images/seating/guest-5.png', description: 'クラフト仲間' },
    { id: 'N5', name: '柴田 浩', nameEn: 'Hiroshi Shibata', relationship: '友人', table: 'N', avatar: '/images/seating/guest-6.png', description: '歴史仲間' },
    { id: 'N6', name: '丸山 恵', nameEn: 'Megumi Maruyama', relationship: '友人', table: 'N', avatar: '/images/seating/guest-7.png', description: '古着仲間' },
    { id: 'N7', name: '木下 章', nameEn: 'Akira Kinoshita', relationship: '友人', table: 'N', avatar: '/images/seating/guest-8.png', description: 'パズル仲間' },
    
    // テーブルO
    { id: 'O1', name: '小山 宏美', nameEn: 'Hiromi Oyama', relationship: '友人', table: 'O', avatar: '/images/seating/guest-9.png', description: 'ボタニカル仲間' },
    { id: 'O2', name: '浜田 裕太', nameEn: 'Yuta Hamada', relationship: '友人', table: 'O', avatar: '/images/seating/guest-10.png', description: 'アウトドア仲間' },
    { id: 'O3', name: '望月 真理', nameEn: 'Mari Mochizuki', relationship: '友人', table: 'O', avatar: '/images/seating/guest-1.png', description: 'スイーツ仲間' },
    { id: 'O4', name: '富田 慎一', nameEn: 'Shinichi Tomita', relationship: '友人', table: 'O', avatar: '/images/seating/guest-2.png', description: 'アニメ仲間' },
    { id: 'O5', name: '石田 明美', nameEn: 'Akemi Ishida', relationship: '友人', table: 'O', avatar: '/images/seating/guest-3.png', description: 'カクテル仲間' },
    { id: 'O6', name: '吉川 建', nameEn: 'Ken Yoshikawa', relationship: '友人', table: 'O', avatar: '/images/seating/guest-4.png', description: '音楽仲間' },
    { id: 'O7', name: '沢田 綾', nameEn: 'Aya Sawada', relationship: '友人', table: 'O', avatar: '/images/seating/guest-5.png', description: 'カフェ仲間' },
    
    // テーブルP
    { id: 'P1', name: '大沢 亮太', nameEn: 'Ryota Osawa', relationship: '友人', table: 'P', avatar: '/images/seating/guest-6.png', description: 'ボード仲間' },
    { id: 'P2', name: '宇野 真奈美', nameEn: 'Manami Uno', relationship: '友人', table: 'P', avatar: '/images/seating/guest-7.png', description: 'チーズ仲間' },
    { id: 'P3', name: '杉本 正', nameEn: 'Tadashi Sugimoto', relationship: '友人', table: 'P', avatar: '/images/seating/guest-8.png', description: 'ガーデニング仲間' },
    { id: 'P4', name: '浅野 純子', nameEn: 'Junko Asano', relationship: '友人', table: 'P', avatar: '/images/seating/guest-9.png', description: 'アロマ仲間' },
    { id: 'P5', name: '岡本 浩一', nameEn: 'Koichi Okamoto', relationship: '友人', table: 'P', avatar: '/images/seating/guest-10.png', description: 'サウナ仲間' },
    { id: 'P6', name: '中田 みお', nameEn: 'Mio Nakata', relationship: '友人', table: 'P', avatar: '/images/seating/guest-1.png', description: 'ダンス仲間' },
    { id: 'P7', name: '荒木 治', nameEn: 'Osamu Araki', relationship: '友人', table: 'P', avatar: '/images/seating/guest-2.png', description: 'ボランティア仲間' },
  ];

  // 新郎新婦用のテーブルデータ
  const brideGroomTable = {
    id: '新郎新婦',
    name: '高砂席',
    guests: [
      { id: 'groom', name: '新郎', nameEn: 'Groom', relationship: '新郎', table: '新郎新婦', avatar: '/images/seating/groom.png', description: '新郎' },
      { id: 'bride', name: '新婦', nameEn: 'Bride', relationship: '新婦', table: '新郎新婦', avatar: '/images/seating/bride.png', description: '新婦' }
    ],
    position: { x: 50, y: 15 }
  };

  const tables: Table[] = [
    // 上段 (エントランス側) - A, B, E, F
    { id: 'A', name: 'テーブルA (友人)', guests: mockGuests.filter(g => g.table === 'A'), position: { x: 15, y: 30 } },
    { id: 'B', name: 'テーブルB (友人)', guests: mockGuests.filter(g => g.table === 'B'), position: { x: 35, y: 30 } },
    { id: 'E', name: 'テーブルE (同僚)', guests: mockGuests.filter(g => g.table === 'E'), position: { x: 65, y: 30 } },
    { id: 'F', name: 'テーブルF (同僚)', guests: mockGuests.filter(g => g.table === 'F'), position: { x: 85, y: 30 } },
    
    // 中上段 - C, D (家族テーブル)
    { id: 'C', name: 'テーブルC (新郎家族)', guests: mockGuests.filter(g => g.table === 'C'), position: { x: 40, y: 42 } },
    { id: 'D', name: 'テーブルD (新婦家族)', guests: mockGuests.filter(g => g.table === 'D'), position: { x: 60, y: 42 } },
    
    // 中段 - G, H, K, L
    { id: 'G', name: 'テーブルG (友人)', guests: mockGuests.filter(g => g.table === 'G'), position: { x: 15, y: 55 } },
    { id: 'H', name: 'テーブルH (友人)', guests: mockGuests.filter(g => g.table === 'H'), position: { x: 35, y: 55 } },
    { id: 'K', name: 'テーブルK (友人)', guests: mockGuests.filter(g => g.table === 'K'), position: { x: 65, y: 55 } },
    { id: 'L', name: 'テーブルL (友人)', guests: mockGuests.filter(g => g.table === 'L'), position: { x: 85, y: 55 } },
    
    // 中下段 - I, J
    { id: 'I', name: 'テーブルI (友人)', guests: mockGuests.filter(g => g.table === 'I'), position: { x: 40, y: 68 } },
    { id: 'J', name: 'テーブルJ (友人)', guests: mockGuests.filter(g => g.table === 'J'), position: { x: 60, y: 68 } },
    
    // 下段 (高砂席側) - M, N, O, P
    { id: 'M', name: 'テーブルM (友人)', guests: mockGuests.filter(g => g.table === 'M'), position: { x: 15, y: 80 } },
    { id: 'N', name: 'テーブルN (友人)', guests: mockGuests.filter(g => g.table === 'N'), position: { x: 35, y: 80 } },
    { id: 'O', name: 'テーブルO (友人)', guests: mockGuests.filter(g => g.table === 'O'), position: { x: 65, y: 80 } },
    { id: 'P', name: 'テーブルP (友人)', guests: mockGuests.filter(g => g.table === 'P'), position: { x: 85, y: 80 } },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-sage/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <MapPin className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-accent mb-4">
            席次表
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            当日の座席配置をご確認ください。テーブルをクリックすると詳細が表示されます。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 席次図 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="font-serif text-2xl font-semibold text-accent mb-6 text-center">
                会場レイアウト
              </h2>
              
              {/* 新郎新婦席 (高砂席) */}
              <div
                className="absolute bg-gradient-to-r from-primary/30 to-sage/30 rounded-xl px-6 py-3 z-10 border-2 border-primary/20"
                style={{ left: `${brideGroomTable.position.x}%`, top: `${brideGroomTable.position.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className="flex items-center justify-center">
                  <Crown className="w-8 h-8 text-primary mr-3" />
                  <div className="text-center">
                    <p className="font-serif text-xl font-bold text-accent mb-1">
                      新郎 新婦
                    </p>
                    <p className="text-sm text-accent/70 font-medium">
                      高砂席
                    </p>
                  </div>
                </div>
              </div>

              {/* テーブル配置 */}
              <div className="relative h-[500px] bg-gradient-to-br from-cream/30 via-white to-sage/20 rounded-2xl overflow-hidden p-4 border border-sage/30">
                {tables.map((table, index) => (
                  <motion.div
                    key={table.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    className={`absolute w-16 h-16 rounded-full cursor-pointer transition-all duration-200 flex items-center justify-center border-2 ${
                      selectedTable === table.id
                        ? 'bg-primary text-white shadow-xl border-primary'
                        : table.id === 'C' || table.id === 'D' 
                          ? 'bg-sage/20 text-accent shadow-md hover:shadow-lg border-sage/30'
                          : 'bg-white text-accent shadow-md hover:shadow-lg border-gray-200'
                    }`}
                    style={{
                      left: `${table.position.x}%`,
                      top: `${table.position.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => setSelectedTable(selectedTable === table.id ? null : table.id)}
                  >
                    <span className="text-lg font-bold">{table.id}</span>

                    {/* Guest Names - ホバー時のみ表示 */}
                    {table.guests.length > 0 && selectedTable !== table.id && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 min-w-max z-20"
                      >
                        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-xl p-3 text-xs border border-sage/20">
                          <div className="text-center mb-2">
                            <span className="font-semibold text-accent text-sm">{table.name}</span>
                          </div>
                          {table.guests.slice(0, 4).map((guest, index) => (
                            <div key={guest.id} className="text-accent/80 whitespace-nowrap py-0.5">
                              {guest.name}
                            </div>
                          ))}
                          {table.guests.length > 4 && (
                            <div className="text-accent/60 text-center mt-1">
                              他{table.guests.length - 4}名
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ゲストリスト */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h3 className="font-serif text-xl font-semibold text-accent mb-4">
                テーブル詳細
              </h3>
              
              {selectedTable ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {(() => {
                    const table = tables.find(t => t.id === selectedTable);
                    return table ? (
                      <div>
                        <h4 className="font-medium text-accent mb-4">
                          テーブル {table.id}: {table.name}
                        </h4>
                        <div className="space-y-3">
                          {table.guests.map((guest) => (
                            <motion.div
                              key={guest.id}
                              whileHover={{ scale: 1.02 }}
                              className="flex items-center p-3 bg-muted rounded-lg cursor-pointer hover:shadow-md transition-all duration-200"
                              onClick={() => setSelectedGuest(guest)}
                            >
                              <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3">
                                <Image
                                  src={guest.avatar}
                                  alt={guest.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-accent flex items-center">
                                  {guest.name}
                                  {guest.isVip && (
                                    <Crown className="w-4 h-4 text-primary ml-2" />
                                  )}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {guest.relationship}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    ) : null;
                  })()}
                </motion.div>
              ) : (
                <p className="text-gray-500 text-center py-8">
                  テーブルを選択してください
                </p>
              )}
            </div>

            {/* 凡例 */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h3 className="font-serif text-xl font-semibold text-accent mb-4">
                凡例
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-primary rounded-full mr-3" />
                  <span className="text-sm text-gray-600">選択中のテーブル</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-white border border-gray-300 rounded-full mr-3" />
                  <span className="text-sm text-gray-600">通常のテーブル</span>
                </div>
                <div className="flex items-center">
                  <Crown className="w-6 h-6 text-primary mr-3" />
                  <span className="text-sm text-gray-600">ご家族</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Guest Detail Modal */}
        {selectedGuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedGuest(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden mb-6">
                  <Image
                    src={selectedGuest.avatar}
                    alt={selectedGuest.name}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <h3 className="font-serif text-2xl font-semibold text-accent mb-2">
                  {selectedGuest.name}
                </h3>
                
                <p className="text-lg text-accent/70 mb-4">
                  {selectedGuest.nameEn}
                </p>
                
                <div className="inline-flex items-center px-4 py-2 bg-sage/10 rounded-full mb-6">
                  <span className="text-sage font-medium">
                    {selectedGuest.relationship}
                  </span>
                  {selectedGuest.isVip && (
                    <Crown className="w-4 h-4 text-primary ml-2" />
                  )}
                </div>
                
                <p className="text-accent/80 leading-relaxed mb-6">
                  {selectedGuest.description}
                </p>
                
                <button
                  onClick={() => setSelectedGuest(null)}
                  className="bg-sage text-white px-6 py-3 rounded-full hover:bg-sage/90 transition-colors duration-200"
                >
                  閉じる
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}