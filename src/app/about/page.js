'use client';

export default function AboutPage() {
  return (
    <section
      id="about"
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 py-16"
      style={{ backgroundImage: `url('/images/aboutt.jpg!bw700')` }}
    >
      <div className="max-w-4xl text-center p-10 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 text-white transition-transform duration-300 hover:scale-105">
          About Us
        </h2>
        <p className="text-lg text-white leading-relaxed hover:text-white/90 transition duration-300">
          Welcome to <strong>Coffee Lea</strong> — your neighborhood sanctuary for rich aromas,
          handcrafted brews, and warm connections.
          <br /><br />
          Founded in 2023, Coffee Lea was born out of a passion for exceptional coffee and a love
          for cozy, welcoming spaces. Whether you're a morning commuter grabbing your daily espresso,
          a freelancer in need of a creative corner, or a friend catching up over cappuccinos —
          Coffee Lea is your go-to destination for premium brews and memorable moments.
        </p>
      </div>
    </section>
  );
}
