export const codeExample = {
  "App.jsx": `
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-6 text-center">
      <h1 className="text-xl font-bold mb-4">
        Counter: {count}
      </h1>

      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Increment
      </button>
    </div>
  );
}

export default App;
`,

  "Hero.jsx": `
import { useEffect, useState } from "react";

const Hero = () => {
  const [x, setX] = useState(0);

  useEffect(() => {
    const move = (e) => setX(e.clientX);
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">
        Mouse X: {x}
      </h1>
    </section>
  );
};

export default Hero;
`,

  "Navbar.jsx": `
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="p-4 bg-gray-900 text-white">
      <button onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div className="mt-2 space-y-2">
          <a href="#">Home</a>
          <a href="#">About</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
`,
};



export const floatingCards = {
  "App.jsx": {
    bgColor: "bg-blue-500/10",
    iconColor: "text-blue-400",
    textColor: "text-blue-200",
    contentColor: "text-blue-300",
    icon: "📱",
    title: "Mobile App",
    content:"Igssax Tech's mobile app offers seamless access to our AI services on the go."
  },

  "Hero.jsx": {
    bgColor: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
    textColor: "text-cyan-200",
    contentColor: "text-cyan-300",
    icon: "💻",
    title: "Web Dashboard",
    content:"Igssax Tech's web dashboard provides a comprehensive interface for managing your AI projects."
  },

  "Navbar.jsx": {
    bgColor: "bg-green-500/10",
    iconColor: "text-green-400",
    textColor: "text-green-200",
    contentColor: "text-green-300",
    icon: "⚙️",
    title: "Settings",
    content:"Igssax Tech's settings panel allows you to customize your AI experience with ease."
  }
}
