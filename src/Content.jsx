import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

gsap.registerPlugin(SplitText);

const Content = () => {
  useGSAP(() => {
    const text = new SplitText("h1", { type: "words" });
    gsap.from(text.words, { duration: 1, y: 100, opacity: 0, stagger: 0.05 });

    gsap.from(".hero p", {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: 0.5,
    });

    gsap.to("button", {
      y: 0,
      opacity: 1,
      duration: 1,
      delay: 1,
    });
  });

  return (
    <div className="hero w-full h-dvh pt-40 text-white">
      <div className="ps-20">
        <h1 className="text-8xl font-semibold max-w-3xl uppercase">
          The Risk Free way to use your NFT
        </h1>
        <p className="my-20 text-xl max-w-xl">
          Your single web3 identity across multiple wallets on multiple
          blockchains. Be social, play games, shop merch, and go to events.
          Never risk losing the NFTs you love.
        </p>
        <button className="outline-none bg-white text-black px-5 py-3 opacity-0 translate-y-5">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Content;
