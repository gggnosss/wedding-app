'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, Users, Home, Utensils, Crown } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/menu', label: 'Menu', icon: Utensils },
    { href: '/seating', label: 'Seat Map', icon: Users },
    { href: '/about', label: 'About Us', icon: Crown },
    { href: '/love-story', label: 'Love Story', icon: Heart },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between sm:justify-between items-center h-16">
          <Link href="/" className="hidden sm:block font-serif text-2xl font-bold text-accent">
            Wedding App
          </Link>
          
          <div className="flex space-x-5 sm:space-x-8 w-full sm:w-auto justify-start sm:justify-end">
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className="relative flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm font-medium transition-colors"
                >
                  <Icon size={14} className="sm:size-4" />
                  <span className={isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}>
                    {label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="underline"
                      className="absolute -bottom-4 left-0 right-0 h-0.5 bg-primary"
                      initial={false}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}