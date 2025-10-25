import Header from "./components/Header";
import Catalog from "./pages/Catalog";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-gray-950 text-white">
      <Header />
      <Catalog />
      <Footer />
    </div>
  );
}

export default App;
