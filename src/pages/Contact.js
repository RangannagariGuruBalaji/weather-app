import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: "#f0f4f8",
        textAlign: "center"
      }}
    >

      <h1>Contact Me</h1>

      <p
        style={{
          fontSize: "18px",
          marginBottom: "30px"
        }}
      >
        Connect with me through the platforms below.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          fontSize: "40px"
        }}
      >

        <a
          href="https://github.com/RangannagariGuruBalaji"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a href="mailto:br920166@gmail.com">
          <FaEnvelope />
        </a>

      </div>

    </div>
  );
}

export default Contact;