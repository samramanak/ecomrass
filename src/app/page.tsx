export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* ===== Header ===== */}
      <header className="bg-black text-white p-6 text-center">
        <h1 className="text-3xl font-bold">
          <span className="text-pink-500">Samra</span>{" "}
          <span className="text-yellow-400">E-Commerce</span>
        </h1>
        <p className="text-sm mt-2">My Portfolio Website</p>
      </header>

      {/* ===== Navbar ===== */}
      <nav className="bg-gray-800 text-white flex justify-center gap-10 py-3">
        <a href="#home" className="hover:text-pink-400">Home</a>
        <a href="#about" className="hover:text-pink-400">About</a>
        <a href="#contact" className="hover:text-pink-400">Contact</a>
      </nav>

      {/* ===== Home Section ===== */}
      <section id="home" className="flex flex-col items-center justify-center flex-1 py-16 bg-gray-100">
        <img
          src="/sm.jfif"
          alt="Profile"
          className="w-40 h-40 rounded-full border-4 border-pink-500 mb-6"
        />
        <h2 className="text-4xl font-extrabold text-center">
          Hi, I'm{" "}
          <span className="text-purple-600">Samra</span>
        </h2>
        <p className="mt-4 text-gray-700 text-center max-w-xl">
          I am building my E-Commerce Portfolio using Next.js 15, TypeScript and Tailwind CSS.
        </p>
      </section>

      {/* ===== About Section ===== */}
      <section id="about" className="py-16 bg-white text-center">
        <h2 className="text-3xl font-bold text-pink-500 mb-4">About Me</h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          I am a passionate web developer learning modern technologies like
          Next.js, TypeScript and Tailwind CSS to create fast and responsive
          websites.
        </p>
      </section>

      {/* ===== Contact Section ===== */}
      <section id="contact" className="py-16 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-purple-600 mb-4">Contact Me</h2>
        <p className="text-gray-700">Email: samramanak52@email.com</p>
        <p className="text-gray-700"></p>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-black text-white text-center py-4">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-pink-500 font-bold">Samra</span>. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}
