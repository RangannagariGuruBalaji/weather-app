import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {

  return (
    <BrowserRouter>

      <div>

        <nav
          style={{
            display: "flex",
            gap: "20px",
            padding: "20px",
            backgroundColor: "black"
          }}
        >

          <Link
            to="/"
            style={{ color: "white", textDecoration: "none" }}
          >
            Home
          </Link>

          <Link
            to="/about"
            style={{ color: "white", textDecoration: "none" }}
          >
            About
          </Link>

          <Link
            to="/contact"
            style={{ color: "white", textDecoration: "none" }}
          >
            Contact
          </Link>

        </nav>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;