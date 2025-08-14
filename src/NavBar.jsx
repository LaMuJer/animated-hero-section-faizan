import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const NavBar = () => {
  useGSAP(() => {
    gsap.from("svg", { duration: 1, x: -100, opacity: 0 });
    gsap.from("button", { duration: 1, x: 100, opacity: 0 });
    gsap.from("nav p", { duration: 1, y: -100, opacity: 0, stagger: 0.1 });
  });

  return (
    <nav className="fixed top-0 left-0 z-50 w-full text-white py-3">
      <div className="container mx-auto flex justify-between items-center">
        <div className="size-10">
          <svg
            viewBox="0 0 24 24"
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M7 7l5-3 5 3-5 3-5-3z" />
            <path d="M7 12l5 3 5-3" />
            <path d="M7 17l5 3 5-3" />
          </svg>
        </div>

        <div className="flex items-center gap-7">
          <p>Home</p>
          <p>About</p>
          <p>Services</p>
        </div>

        <div className="">
          <button className="outline-none bg-white text-black px-5 py-3">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
