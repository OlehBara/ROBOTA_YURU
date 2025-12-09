import React from 'react';

function Footer() {
  const links = [
    "Terms",
    "Privacy Policy",
    "Privacy Rights Policy",
    "Disclaimer",
    "How We Rate",
    "Contact",
    "About"
  ];

  return (
    <footer className="bg-[#0a1e3d] text-white py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
          {links.map((link, index) => (
            <React.Fragment key={link}>
              <a href="#" className="hover:text-[#d4af37] transition-colors">
                {link}
              </a>
              {index < links.length - 1 && (
                <span className="text-gray-500">•</span>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="text-center mt-6 text-xs text-gray-400">
          © 2025 All Rights Reserved
        </div>
      </div>
    </footer>
  );
}

export default Footer;