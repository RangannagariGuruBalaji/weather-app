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
            backgroundColor: "black",
            justifyContent: "center"
          }}
        >

          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              transition: "0.3s",
              fontSize: "18px"
            }}
          >
            Home
          </Link>

          <Link
            to="/about"
            style={{
              color: "white",
              textDecoration: "none",
              transition: "0.3s",
              fontSize: "18px"
            }}
          >
            About
          </Link>

          <Link
            to="/contact"
            style={{
              color: "white",
              textDecoration: "none",
              transition: "0.3s",
              fontSize: "18px"
            }}
          >
            Contact
          </Link>

        </nav>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

        <footer
          style={{
            backgroundColor: "black",
            color: "white",
            textAlign: "center",
            padding: "15px"
          }}
        >

          <p>
          | @ Designed & Developed with ReactJS by R Guru Balaji |
          </p>

        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;