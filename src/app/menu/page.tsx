'use client';

import { motion } from 'framer-motion';


export default function MenuPage() {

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