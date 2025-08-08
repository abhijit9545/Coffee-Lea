'use client';

export default function MenuPage() {
  const menuItems = [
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
      desc: "Brew your coffee as you normally would. In a separate pot, heat the milk and mix in the hot chocolate powder (or cocoa and sugar) until smooth.",
    },
  ];

  return (
    <section
      id="menu"
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 py-16 overflow-x-auto"
      style={{ backgroundImage: `url('/images/menuu.jpg!w700wp')` }}
    >
      <div className="max-w-7xl w-full animate-fade-in">
        <h2 className="text-4xl font-bold text-white mb-10 text-center transition-transform duration-300 hover:scale-105">
          Our Menu
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="rounded-xl shadow-lg overflow-hidden w-full flex flex-col transform transition duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-2xl bg-black/50 backdrop-blur-md"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-48 object-cover transition-opacity duration-300 hover:opacity-90"
              />
              <div className="p-4 flex flex-col justify-between flex-grow text-white">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-white/80 mb-4">{item.desc}</p>
                </div>
                <div className="flex justify-center mt-auto">
                  <button className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 hover:scale-105 transition-transform duration-300 font-medium shadow hover:shadow-lg">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
