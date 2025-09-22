import React from 'react';
import { Leaf } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white shadow-t-sm">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500">
        <div className="flex justify-center items-center mb-2">
            <Leaf className="text-primary" size={20}/>
            <p className="text-sm ml-2">&copy; {new Date().getFullYear()} LCA Sustainability Tool. All rights reserved.</p>
        </div>
        <p className="text-xs">
          Built for a sustainable future.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
