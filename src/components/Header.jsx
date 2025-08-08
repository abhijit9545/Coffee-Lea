// // 'use client';

// // import Link from 'next/link';

// // export default function Header() {
// //   return (
// //     <header className="text-white px-6 py-4 fixed top-0 left-0 w-full z-50">
// //       <nav className="flex justify-between items-center max-w-6xl mx-auto">
// //         <h1 className="text-xl font-bold">Coffee Lea</h1>
// //         <ul className="flex space-x-6 text-sm font-medium">
// //           <li><Link href="/" className="hover:text-amber-400">Home</Link></li>
// //           <li><Link href="/about" className="hover:text-amber-400">About</Link></li>
// //           <li><Link href="/menu" className="hover:text-amber-400">Menu</Link></li>
// //           <li><Link href="/contact" className="hover:text-amber-400">Contact</Link></li>
// //         </ul>
// //       </nav>
// //     </header>
// //   );
// // }


// 'use client';

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { Menu, X } from 'lucide-react';
// import { usePathname } from 'next/navigation';

// export default function Header() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const pathname = usePathname();

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navItems = [
//     { label: 'Home', href: '/' },
//     { label: 'About', href: '/about' },
//     { label: 'Menu', href: '/menu' },
//     { label: 'Contact', href: '/contact' },
//   ];

//   return (
//     <header
//       className={`fixed top-0 left-0 w-full z-50 px-6 py-4 transition-all duration-300 ${
//         isScrolled ? 'bg-black/70 backdrop-blur-md shadow-lg' : 'bg-transparent'
//       }`}
//     >
//       <nav className="max-w-6xl mx-auto flex justify-between items-center">
//         <h1 className="text-3xl font-blackword text-white hover:text-amber-400 transition">Coffee Lea</h1>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-6 text-sm font-medium">
//           {navItems.map(({ label, href }) => (
//             <li key={href}>
//               <Link
//                 href={href}
//                 className={`transition ${
//                   pathname === href ? 'text-amber-400' : 'text-white hover:text-amber-400'
//                 }`}
//               >
//                 {label}
//               </Link>
//             </li>
//           ))}
//         </ul>

//         {/* Mobile Menu Toggle */}
//         <div className="md:hidden text-white">
//           <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle Menu">
//             {mobileOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Menu Dropdown */}
//       {mobileOpen && (
//         <div className="md:hidden bg-black/80 backdrop-blur-lg mt-4 px-6 py-4 rounded-lg shadow-md">
//           <ul className="flex flex-col space-y-4 text-white text-base font-medium">
//             {navItems.map(({ label, href }) => (
//               <li key={href}>
//                 <Link
//                   href={href}
//                   className={`block transition ${
//                     pathname === href ? 'text-amber-400' : 'hover:text-amber-400'
//                   }`}
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   {label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </header>
//   );
// }


'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-4">
      <nav className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-blackword text-white hover:text-amber-400 transition">
          Coffee Lea
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-sm font-medium">
          {navItems.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className={`transition ${
                  pathname === href ? 'text-amber-400' : 'text-white hover:text-amber-400'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <div className="md:hidden text-white">
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle Menu">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden mt-4 px-6 py-4 rounded-lg">
          <ul className="flex flex-col space-y-4 text-white text-base font-medium bg-black/90 backdrop-blur-md p-4 rounded-lg shadow-lg">
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`block transition ${
                    pathname === href ? 'text-amber-400' : 'hover:text-amber-400'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
