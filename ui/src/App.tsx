import ContactForm from "./components/ContactForm";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1>Your Company</h1>
          <p>Building innovative solutions for the future</p>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="container">
            <h2>Welcome to Our Company</h2>
            <p>
              We are a leading company dedicated to providing exceptional
              services and innovative solutions. Our team of experts is
              committed to helping you achieve your goals and exceed your
              expectations.
            </p>
          </div>
        </section>

        <section className="services">
          <div className="container">
            <h2>Our Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <h3>Consulting</h3>
                <p>
                  Expert advice and strategic guidance to help your business
                  grow.
                </p>
              </div>
              <div className="service-card">
                <h3>Development</h3>
                <p>
                  Custom software solutions tailored to your specific needs.
                </p>
              </div>
              <div className="service-card">
                <h3>Support</h3>
                <p>24/7 support to ensure your systems run smoothly.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact">
          <div className="container">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Your Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
