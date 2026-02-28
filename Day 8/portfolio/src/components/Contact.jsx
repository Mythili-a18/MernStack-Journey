import { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [clicked, setClicked] = useState(false);

  return (
    <section className="contact">
      <h2>Contact Me</h2>

      <p>Email: amythili18042005@gmail.com</p>
      <p>Phone: 7708737161</p>

      <button onClick={() => setClicked(true)}>
        Click Me
      </button>

      {clicked && <p>Thanks for reaching out!</p>}
    </section>
  );
}

export default Contact;