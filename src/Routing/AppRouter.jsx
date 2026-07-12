import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../Components/Navbar";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contect";


function AppRouter() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
         <Route path="/Contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default AppRouter;