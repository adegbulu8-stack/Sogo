function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <h2 className="text-5xl font-bold mb-4">Build Something Amazing</h2>
      <p className="text-lg mb-6 max-w-xl">
        A modern single-page website built with React components.
      </p>
      <a href="#services" className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-200">
        Get Started
      </a>
    </section>
  );
}

export default Hero;
