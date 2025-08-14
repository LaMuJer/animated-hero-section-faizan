import Content from "./Content";
import NavBar from "./NavBar";
import OrbitalUI from "./OrbitalUI";

const App = () => {
  return (
    <main className="h-dvh bg-black">
      <NavBar />
      <div className="grid grid-cols-2">
        <Content />
        <OrbitalUI />
      </div>
    </main>
  );
};

export default App;
