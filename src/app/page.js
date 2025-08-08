'use client';

import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="text-white select-none">

      {/* ✅ Hero Section */}
      <section
        className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-start px-6"
        style={{ backgroundImage: `url('/images/herofinal.jpg!bw700')` }}
      >
        <div className="max-w-xl text-left p-10 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-amber-50 transition-all duration-500 hover:scale-105">
            Start Your Day With <br /> A Fresh Coffee
          </h2>
          <p className="text-gray-100 mb-6 transition-opacity duration-300 hover:opacity-90">
            Coffee is a popular and beloved beverage enjoyed by people around the world.
          </p>
          <button className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 hover:scale-105 transition-transform font-medium">
            Order Now
          </button>
        </div>
      </section>

      {/* ✅ About Section */}
      <section
        id="about"
        className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6"
        style={{ backgroundImage: `url('/images/aboutt.jpg!bw700')` }}
      >
        <div classN="max-w-4xl text-center p-10 animate-fade-in">
          <h2 className="text-3xl font-semibold mb-4 text-white">About Us</h2>
          <p className="text-lg text-white leading-relaxed hover:text-white/90 transition duration-300">
            Welcome to <strong>Coffee Lea</strong> — your neighborhood sanctuary for rich aromas,
            handcrafted brews, and warm connections.
            <br /><br />
            Founded in 2023, Coffee Lea was born out of a passion for exceptional coffee and a love
            for cozy, welcoming spaces...
          </p>
        </div>
      </section>

      {/* ✅ Menu Section */}
      <section
        id="menu"
        className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 py-16 overflow-x-auto"
        style={{ backgroundImage: `url('/images/menuu.jpg!w700wp')` }}
      >
        <div className="max-w-7xl w-full">
          <h2 className="text-4xl font-bold text-white mb-10 text-center">Our Menu</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Espresso",
                img: "/images/espresso.webp",
                desc: "Espresso is a concentrated coffee beverage brewed by forcing hot water through finely-ground coffee beans under high pressure.",
              },
              {
                title: "Cappuccino",
                img: "/images/cappuccino.jpg",
                desc: "A cappuccino is a classic Italian coffee drink made with espresso, steamed milk, and milk foam.",
              },
              {
                title: "Latte",
                img: "/images/latte.jpg",
                desc: "A latte, or caffè latte, is a coffee drink made with espresso and steamed milk, topped with a thin layer of foamed milk.",
              },
              {
                title: "Hot Chocolate",
                img: "/images/chocklate.avif",
                desc: "Brew your coffee as you normally would. In a separate pot, heat the milk and mix in the hot chocolate powder until smooth.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-xl shadow-lg overflow-hidden w-full flex flex-col transform transition-transform hover:scale-105 bg-black/50 backdrop-blur-md"
              >
                <img src={item.img} alt={item.title} className="w-full h-48 object-cover transition-opacity duration-300 hover:opacity-90" />
                <div className="p-4 flex flex-col justify-between flex-grow text-white">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-white/80 mb-4">{item.desc}</p>
                  </div>
                  <div className="flex justify-center mt-auto">
                    <button className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 hover:scale-105 transition-transform font-medium">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Contact Section */}
<section
  id="contact"
  className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 py-16"
  style={{ backgroundImage: `url('/images/contactt.jpg')` }}
>
  <div className="max-w-4xl w-full rounded-lg p-10 text-white">
    <h2 className="text-3xl font-semibold mb-6 text-center transition-transform duration-300 hover:scale-105">
      Contact Us
    </h2>

    <form className="space-y-6">
      {/* Name Field */}
      <div>
        <label className="block mb-2 text-sm font-medium">Your Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          className="w-full px-4 py-2 rounded border border-white bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-amber-50 transition duration-300"
        />
      </div>

      {/* Menu Item Select */}
      <div>
        <label className="block mb-2 text-sm font-medium">Select a Menu Item</label>
        <select
          className="w-full px-4 py-2 rounded border border-white bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-amber-50 transition duration-300"
        >
          <option className="bg-black text-white" value="">-- Choose a coffee --</option>
          <option className="bg-black text-white" value="Espresso">Espresso</option>
          <option className="bg-black text-white" value="Cappuccino">Cappuccino</option>
          <option className="bg-black text-white" value="Latte">Latte</option>
          <option className="bg-black text-white" value="Hot Chocolate">Hot Chocolate</option>
        </select>
      </div>

      {/* Feedback Textarea */}
      <div>
        <label className="block mb-2 text-sm font-medium">Your Feedback</label>
        <textarea
          rows="4"
          placeholder="Write your thoughts..."
          className="w-full px-4 py-2 rounded border border-white bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-amber-50 transition duration-300"
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="text-center">
        <button
          type="submit"
          className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition font-medium"
        >
          Submit Feedback
        </button>
      </div>
    </form>
  </div>
</section>


      {/* ✅ Footer */}
      <footer className="bg-[#010101] text-white px-6 py-6 mt-0">
        <div className="max-w-6xl mx-auto text-center text-sm">
          <p>
            Designed & Developed By : VM3 Tech Solutions LLP <br />
            © {new Date().getFullYear()} Coffee Lea. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transform transition-transform hover:scale-125"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
