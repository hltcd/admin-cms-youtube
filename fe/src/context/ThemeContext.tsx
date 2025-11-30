import React, { createContext, useState, useEffect } from 'react';
import { ConfigProvider, theme } from 'antd';

type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    const html = document.querySelector('html');
    if (isDark) {
      html?.classList.add('dark');
    } else {
      html?.classList.remove('dark');
    }
    localStorage.setItem('theme', JSON.stringify(isDark));
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <ConfigProvider
        theme={{
          algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            colorPrimary: '#1677ff',
          },
          components: {
            Layout: {
              headerBg: isDark ? '#1f1f1f' : '#ffffff', // Header
              siderBg: isDark ? '#141414' : '#f7f7f7', // Sidebar
              triggerBg: isDark ? '#1c1c1c' : '#ffffff', // Collapse button
              bodyBg: isDark ? '#1e1e1e' : '#f0f2f5', // Content
            },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};
