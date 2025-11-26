import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import FruitList from "./pages/FruitList";
import AddFruit from "./pages/AddFruit";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fruits" element={<FruitList />} />
        <Route path="/add-fruit" element={<AddFruit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
