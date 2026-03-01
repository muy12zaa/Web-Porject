import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    // เปลี่ยนเป็น bg-gray-50
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto py-6 px-4 w-full">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;