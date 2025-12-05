'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function Navigation() {
  const pathname = usePathname();
  const { redditPageUnlocked } = useStore();

  const navItems = [
    { name: 'Home', path: '/', icon: '🏠' },
    { name: 'Evidence', path: '/evidence', icon: '📸' },
    { name: 'Library', path: '/library', icon: '📚' },
    { name: 'Leads', path: '/leads', icon: '👥' },
    { name: 'Find Customers', path: '/reddit', icon: '🔍', locked: !redditPageUnlocked },
  ];

  return (
    <nav className="fixed left-0 top-[73px] bottom-0 w-64 bg-white border-r border-gray-200 z-40">
      <div className="p-6">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Vamo</h1>
          <p className="text-sm text-gray-500">100 Days to 100K</p>
        </div>

        {/* Navigation Items */}
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            const isLocked = item.locked;

            return (
              <li key={item.path}>
                <Link
                  href={isLocked ? '#' : item.path}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}
                    ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                  onClick={(e) => isLocked && e.preventDefault()}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                  {isLocked && (
                    <span className="ml-auto text-xs">🔒</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
