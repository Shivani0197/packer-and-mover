import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CityPage from "./components/CityPage";
import Advertise from "./pages/Advertise";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/packers-movers-bangalore"
          element={<CityPage city="Bangalore" />}
        />

        <Route
          path="/packers-movers-delhi"
          element={<CityPage city="Delhi" />}
        />

        <Route
          path="/packers-movers-mumbai"
          element={<CityPage city="Mumbai" />}
        />

        <Route
          path="/advertise-with-us"
          element={<Advertise />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />
      </Routes>
    </BrowserRouter>
  );
}