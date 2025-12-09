import React from 'react';

function Header() {
  return (
    <header className="bg-[#0a1e3d] text-white py-3">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="bg-[#d4af37] text-black px-2 py-1 font-bold text-sm">MV</span>
          <span className="font-semibold tracking-wide">MATTRESS VERDICT</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span className="font-semibold">SECURE</span>
          <span className="text-xs opacity-75">SSL ENCRYPTION</span>
        </div>
      </div>
    </header>
  );
}

export default Header;