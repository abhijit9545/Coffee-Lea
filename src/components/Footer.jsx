import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#141312] text-white px-6 py-6 mt-0">
      <div className="max-w-6xl mx-auto text-center text-sm">
        <p>
          Designed & Developed By : VM3 Tech Solutions LLP <br />
          © {new Date().getFullYear()} Coffee Lea. All rights reserved.
        </p>

        <div className="flex justify-center space-x-6 mt-4">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
            <Instagram size={20} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
            <Facebook size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
            <Twitter size={20} />
          </a>
        </div> 
      </div>
    </footer>
  );
}


