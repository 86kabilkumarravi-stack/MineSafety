import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Languages } from 'lucide-react';

const LanguageSelector = () => {
  const { language, setLanguage, languages } = useLanguage();

  return (
    <div className="language-selector" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <Languages size={16} style={{ color: 'var(--text-secondary)' }} />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="lang-select"
        style={{
          background: 'rgba(255, 255, 255, 0.03)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: '9999px',
          padding: '8px 28px 8px 14px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          outline: 'none',
          boxShadow: 'none',
          transition: 'all 0.2s ease',
          WebkitAppearance: 'none',
          MozAppearance: 'none',
          appearance: 'none',
          backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 10px center',
          backgroundSize: '12px',
        }}
        aria-label="Select Language"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} style={{ background: 'var(--bg-sidebar)', color: 'var(--text-primary)' }}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
