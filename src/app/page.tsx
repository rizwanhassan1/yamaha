import React from "react";

const Home = () => {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[80vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1609337745420-5f73854b12da')", // Yamaha bike image
        }}
      >
        <div className="bg-black bg-opacity-50 p-10 rounded-lg text-center text-white max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">Yamaha Bikes</h1>
          <p className="text-lg mb-6">
            Experience speed, style, and performance with Yamaha Motorbikes.  
            Discover our latest models for city rides and long journeys.
          </p>
          <button className="bg-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
            Explore Bikes
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          About Us
        </h2>
        <div className="max-w-4xl mx-auto text-center text-gray-700 text-lg leading-relaxed">
          <p>
            Welcome to the official <span className="font-semibold">Yamaha Bike Showroom</span>.  
            From high-performance sport bikes to comfortable street bikes,  
            Yamaha delivers innovative design, reliability, and unmatched riding experience.
          </p>
        </div>
      </section>

      {/* Bike Models Section */}
      <section className="py-16 px-10">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Our Bike Models
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* R15 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
            <img
              src="/r1.jpg"
              alt="Yamaha R15"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">Yamaha R15</h3>
            <p className="text-gray-600 mt-2">Sporty design with high performance.</p>
          </div>

          {/* MT-15 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
            <img
              src="/mt.jpg"
              alt="Yamaha MT-15"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">Yamaha MT-15</h3>
            <p className="text-gray-600 mt-2">Aggressive naked bike with advanced features.</p>
          </div>

          {/* FZ-S */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
            <img
              src="/fz.jpg"
              alt="Yamaha FZ-S"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">Yamaha FZ-S</h3>
            <p className="text-gray-600 mt-2">Stylish street bike with comfort & efficiency.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Contact Us
        </h2>
        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full border p-3 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-3 rounded h-32"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 w-full">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>
          &copy; {new Date().getFullYear()} Yamaha Bike Showroom. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
