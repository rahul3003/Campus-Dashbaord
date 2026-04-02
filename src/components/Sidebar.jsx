import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Users, Briefcase, TrendingUp, Award, Settings, 
  HelpCircle, LogOut, Menu, X, Rocket, Database, Globe
} from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(window.innerWidth > 1024);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 1024;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(true);
      else setIsOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true },
    { name: 'Students', icon: Users },
    { name: 'Placements', icon: Briefcase },
    { name: 'Analytics', icon: TrendingUp },
    { name: 'Rankings', icon: Award },
    { name: 'Database', icon: Database },
    { name: 'Global Impact', icon: Globe },
  ];

  const sidebarVariants = {
    open: { x: 0, width: 280, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    closed: { x: isMobile ? '-100%' : 80, width: isMobile ? 280 : 80, transition: { type: 'spring', stiffness: 300, damping: 30 } }
  };

  return (
    <>
      {isMobile && (
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{ 
            position: 'fixed', top: '1rem', left: '1rem', zIndex: 100, 
            background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
            padding: '0.5rem', borderRadius: '8px', color: 'var(--text-primary)'
          }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      )}

      <motion.aside
        initial={isMobile ? "closed" : "open"}
        animate={isOpen ? "open" : "closed"}
        variants={sidebarVariants}
        style={{
          height: '100vh',
          backgroundColor: 'var(--bg-secondary)',
          borderRight: '1px solid var(--glass-border)',
          position: isMobile ? 'fixed' : 'relative',
          left: 0, top: 0, bottom: 0,
          zIndex: 90,
          display: 'flex', flexDirection: 'column',
          padding: '1.5rem 0.75rem',
          backdropFilter: 'blur(10px)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.75rem', marginBottom: '2.5rem' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            padding: '0.5rem', borderRadius: '10px'
          }}>
            <Rocket size={24} color="#white" />
          </div>
          {isOpen && <h2 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.01em' }}>Campus <span className="gradient-text">Pro</span></h2>}
        </div>

        <nav style={{ flex: 1 }}>
          {menuItems.map((item) => (
            <div 
              key={item.name} 
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '0.85rem 1rem', borderRadius: '12px',
                marginBottom: '0.5rem', cursor: 'pointer',
                background: item.active ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                color: item.active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                transition: 'all 0.2s',
                overflow: 'hidden'
              }}
            >
              <item.icon size={22} strokeWidth={item.active ? 2.5 : 2} />
              {isOpen && <span style={{ fontSize: '0.925rem', fontWeight: item.active ? '600' : '500', whiteSpace: 'nowrap' }}>{item.name}</span>}
            </div>
          ))}
        </nav>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <Settings size={22} />
            {isOpen && <span style={{ fontSize: '0.925rem', fontWeight: '500' }}>Settings</span>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', cursor: 'pointer', color: '#ff4d4d' }}>
            <LogOut size={22} />
            {isOpen && <span style={{ fontSize: '0.925rem', fontWeight: '600' }}>Logout</span>}
          </div>
        </div>
      </motion.aside>
      
      {isMobile && isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 85, backdropFilter: 'blur(4px)' }}
        />
      )}
    </>
  );
};

export default Sidebar;
