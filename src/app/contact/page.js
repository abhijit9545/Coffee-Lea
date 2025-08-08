'use client';

export default function ContactPage() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 py-16"
      style={{ backgroundImage: `url('/images/contactt.jpg')` }}
    >
      <div className="max-w-4xl w-full rounded-lg p-10 text-white">
        <h2 className="text-3xl font-semibold mb-6 text-center">Contact Us</h2>

        {/* Contact Form */}
        <form className="space-y-6">
          {/* Name Input */}
          <div>
            <label className="block mb-2 text-sm font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded border border-white bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-amber-50 appearance-none"
            />
          </div>

          {/* Menu Selector */}
          <div>
            <label className="block mb-2 text-sm font-medium">Select a Menu Item</label>
            <select
              className="w-full px-4 py-2 rounded border border-white bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-amber-50 appearance-none"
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
              className="w-full px-4 py-2 rounded border border-white bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-amber-50 appearance-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition"
            >
              Submit Feedback
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
