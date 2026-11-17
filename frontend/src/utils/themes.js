export const THEMES = [
  {
    id: 'enterprise',
    name: 'Enterprise Slate',
    category: 'Default (Light)',
    desc: 'Clean corporate Slate-50 canvas with deep navy sidebar and precision blue accents',
    type: 'light',
    previewColors: ['#0F172A', '#2563EB', '#38BDF8', '#F8FAFC'],
    palette: {
      bg: '#F8FAFC',
      sidebar: '#0F172A',
      sidebarBorder: '#1E293B',
      sidebarActive: 'linear-gradient(to right, #1E293B, #334155)',
      sidebarActiveBorder: '#2563EB',
      nav: 'rgba(255, 255, 255, 0.98)',
      navBorder: '#E2E8F0',
      card: '#FFFFFF',
      cardBorder: '#E2E8F0',
      cardHover: '#2563EB',
      cardSoft: '#F1F5F9',
      text: '#0F172A',
      textMuted: '#64748B',
      primary: '#2563EB',
      primaryHover: '#1D4ED8',
      primaryText: '#FFFFFF',
      accent: '#2563EB',
      badgeBg: 'rgba(37, 99, 235, 0.08)',
      badgeText: '#1D4ED8',
      heroGrad: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)'
    }
  },
  {
    id: 'midnight',
    name: 'Obsidian Dark',
    category: 'Dark Mode',
    desc: 'Developer-focused dark obsidian mode with subtle borders and sky blue indicators',
    type: 'dark',
    previewColors: ['#06090E', '#0D1322', '#38BDF8', '#090D16'],
    palette: {
      bg: '#090D16',
      sidebar: '#06090E',
      sidebarBorder: '#161F33',
      sidebarActive: 'linear-gradient(to right, #111A2E, #16223D)',
      sidebarActiveBorder: '#38BDF8',
      nav: 'rgba(13, 19, 34, 0.96)',
      navBorder: '#161F33',
      card: '#0D1322',
      cardBorder: '#161F33',
      cardHover: '#38BDF8',
      cardSoft: '#111A2E',
      text: '#F8FAFC',
      textMuted: '#94A3B8',
      primary: '#38BDF8',
      primaryHover: '#0284C7',
      primaryText: '#06090E',
      accent: '#38BDF8',
      badgeBg: 'rgba(56, 189, 248, 0.12)',
      badgeText: '#38BDF8',
      heroGrad: 'linear-gradient(135deg, #06090E 0%, #0F172A 50%, #06090E 100%)'
    }
  },
  {
    id: 'navy',
    name: 'Executive Navy',
    category: 'Corporate (Light)',
    desc: 'Refined deep navy and crisp white corporate aesthetic with executive teal accent',
    type: 'light',
    previewColors: ['#031B35', '#006B83', '#00A3C4', '#F0F4F8'],
    palette: {
      bg: '#F0F4F8',
      sidebar: '#031B35',
      sidebarBorder: '#0b294c',
      sidebarActive: 'linear-gradient(to right, #004d61, #003747)',
      sidebarActiveBorder: '#00A3C4',
      nav: 'rgba(255, 255, 255, 0.98)',
      navBorder: '#D9E2EC',
      card: '#FFFFFF',
      cardBorder: '#D9E2EC',
      cardHover: '#006B83',
      cardSoft: '#F0F4F8',
      text: '#102A43',
      textMuted: '#627D98',
      primary: '#006B83',
      primaryHover: '#005569',
      primaryText: '#FFFFFF',
      accent: '#00A3C4',
      badgeBg: 'rgba(0, 107, 131, 0.08)',
      badgeText: '#006B83',
      heroGrad: 'linear-gradient(135deg, #031B35 0%, #004B63 50%, #031B35 100%)'
    }
  },
  {
    id: 'indigo',
    name: 'Royal Indigo',
    category: 'Modern SaaS (Dark)',
    desc: 'Deep indigo and graphite theme with refined violet precision cues',
    type: 'dark',
    previewColors: ['#070612', '#110F28', '#6366F1', '#0B0A1A'],
    palette: {
      bg: '#0B0A1A',
      sidebar: '#070612',
      sidebarBorder: '#1F1B45',
      sidebarActive: 'linear-gradient(to right, #1E1A4A, #16133B)',
      sidebarActiveBorder: '#818CF8',
      nav: 'rgba(17, 15, 40, 0.96)',
      navBorder: '#1F1B45',
      card: '#110F28',
      cardBorder: '#1F1B45',
      cardHover: '#6366F1',
      cardSoft: '#18153A',
      text: '#F8FAFC',
      textMuted: '#A5B4FC',
      primary: '#6366F1',
      primaryHover: '#4F46E5',
      primaryText: '#FFFFFF',
      accent: '#818CF8',
      badgeBg: 'rgba(99, 102, 241, 0.15)',
      badgeText: '#818CF8',
      heroGrad: 'linear-gradient(135deg, #070612 0%, #1E1B4B 50%, #070612 100%)'
    }
  },
  {
    id: 'emerald',
    name: 'Emerald Executive',
    category: 'Modern (Dark)',
    desc: 'Subtle dark forest slate with fresh mint telemetry metrics',
    type: 'dark',
    previewColors: ['#030D0A', '#0A1F19', '#10B981', '#05130F'],
    palette: {
      bg: '#05130F',
      sidebar: '#030D0A',
      sidebarBorder: '#12332A',
      sidebarActive: 'linear-gradient(to right, #0A261F, #061F19)',
      sidebarActiveBorder: '#10B981',
      nav: 'rgba(10, 31, 25, 0.96)',
      navBorder: '#12332A',
      card: '#0A1F19',
      cardBorder: '#12332A',
      cardHover: '#10B981',
      cardSoft: '#0E2E25',
      text: '#ECFDF5',
      textMuted: '#A7F3D0',
      primary: '#10B981',
      primaryHover: '#059669',
      primaryText: '#030D0A',
      accent: '#34D399',
      badgeBg: 'rgba(16, 185, 129, 0.15)',
      badgeText: '#34D399',
      heroGrad: 'linear-gradient(135deg, #030D0A 0%, #064E3B 50%, #030D0A 100%)'
    }
  },
  {
    id: 'minimalist',
    name: 'Monochrome Minimal',
    category: 'High Contrast (Light)',
    desc: 'Timeless zinc and pure white minimalist layout with charcoal typography',
    type: 'light',
    previewColors: ['#18181B', '#FFFFFF', '#18181B', '#FAFAFA'],
    palette: {
      bg: '#FAFAFA',
      sidebar: '#18181B',
      sidebarBorder: '#27272A',
      sidebarActive: 'linear-gradient(to right, #27272A, #3F3F46)',
      sidebarActiveBorder: '#FFFFFF',
      nav: 'rgba(255, 255, 255, 0.98)',
      navBorder: '#E4E4E7',
      card: '#FFFFFF',
      cardBorder: '#E4E4E7',
      cardHover: '#18181B',
      cardSoft: '#F4F4F5',
      text: '#09090B',
      textMuted: '#71717A',
      primary: '#18181B',
      primaryHover: '#27272A',
      primaryText: '#FFFFFF',
      accent: '#52525B',
      badgeBg: 'rgba(24, 24, 27, 0.06)',
      badgeText: '#18181B',
      heroGrad: 'linear-gradient(135deg, #18181B 0%, #27272A 50%, #18181B 100%)'
    }
  }
];

export const getThemeById = (id) => {
  return THEMES.find(t => t.id === id) || THEMES[0];
};

export const applyThemeToDocument = (theme) => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const p = theme.palette;

  // Set CSS variables
  root.style.setProperty('--theme-bg', p.bg);
  root.style.setProperty('--theme-card', p.card);
  root.style.setProperty('--theme-card-border', p.cardBorder);
  root.style.setProperty('--theme-card-soft', p.cardSoft);
  root.style.setProperty('--theme-sidebar', p.sidebar);
  root.style.setProperty('--theme-sidebar-border', p.sidebarBorder);
  root.style.setProperty('--theme-nav', p.nav);
  root.style.setProperty('--theme-nav-border', p.navBorder);
  root.style.setProperty('--theme-text', p.text);
  root.style.setProperty('--theme-text-muted', p.textMuted);
  root.style.setProperty('--theme-primary', p.primary);
  root.style.setProperty('--theme-primary-hover', p.primaryHover);
  root.style.setProperty('--theme-primary-text', p.primaryText);
  root.style.setProperty('--theme-accent', p.accent);
  root.style.setProperty('--theme-hero-grad', p.heroGrad);

  // Set dark / light class
  if (theme.type === 'dark') {
    root.classList.add('dark');
    root.classList.remove('light');
  } else {
    root.classList.add('light');
    root.classList.remove('dark');
  }

  root.setAttribute('data-theme', theme.id);
  document.body.style.backgroundColor = p.bg;
  document.body.style.color = p.text;
};
