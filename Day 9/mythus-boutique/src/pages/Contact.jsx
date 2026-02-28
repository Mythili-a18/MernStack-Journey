function Contact() {
  return (
    <div className="container" style={{ marginTop: 80, marginBottom: 80 }}>
      <h2>Contact Us</h2>
      <p style={{ marginTop: 12 }}>Reach out at hello@mythusboutique.com</p>
      <form style={{ marginTop: 20, maxWidth: 600 }}>
        <div style={{ marginBottom: 12 }}>
          <input type="text" placeholder="Your name" style={{ width: "100%", padding: 10 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input type="email" placeholder="Your email" style={{ width: "100%", padding: 10 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <textarea placeholder="Message" style={{ width: "100%", padding: 10, minHeight: 120 }} />
        </div>
        <button className="luxury-btn">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
