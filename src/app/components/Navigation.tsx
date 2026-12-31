import { motion } from 'motion/react';
import { intro } from './intro';

type Tab = 'work' | 'contact';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <motion.div
      initial={intro.on ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="absolute top-[40px] left-0 right-0 flex justify-center z-50 pointer-events-auto intro-menu"
    >
      <div
        data-menu
        className="flex gap-[4px] items-center justify-center p-[5px] relative rounded-[60px] border border-[#e5e5e5] bg-white/50 backdrop-blur-sm"
        style={{
          backgroundImage: "linear-gradient(100.227deg, rgba(255, 255, 255, 0.2) 8.6627%, rgba(255, 255, 255, 0) 105.84%)"
        }}
      >
        <NavItem
          label="Work"
          isActive={activeTab === 'work'}
          onClick={() => onTabChange('work')}
        />
        <NavItem
          label="Contact"
          isActive={activeTab === 'contact'}
          onClick={() => onTabChange('contact')}
        />
      </div>
    </motion.div>
  );
}

function NavItem({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-[16px] py-[7px] rounded-[60px] after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[7px] transition-all duration-300 cursor-pointer
        ${isActive
          ? 'bg-[#efefef] shadow-[inset_1px_-2px_11.2px_0px_rgba(0,0,0,0.04)]'
          : 'hover:bg-[#f5f5f5] bg-transparent'
        }
      `}
    >
      <span className="font-['Work_Sans'] block leading-[normal] not-italic text-[#767676] text-[14px] tracking-wide">
        {label}
      </span>
    </button>
  );
}
