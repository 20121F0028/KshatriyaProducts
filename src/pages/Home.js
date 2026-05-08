import paddy from "../images/paddy.jpg";
import chilli from "../images/chilli.png";
import sugarcane from "../images/sugarcane.webp";
import pumpkin from "../images/pumpkin.jpeg";
import ragi from "../images/ragi.jpeg";
import banana from "../images/banana.jpeg";
import avocado from "../images/avocado.jpeg";
import jaggery from "../images/jaggery.jpeg";

function Home() {
  return (
    <div className="page">

      <h1>Welcome to Kshatriya Farm Products 🌾</h1>

      <p>Fresh farm products directly from our fields</p>

      <div className="product-grid">

        <div className="card">
          <img src={paddy} alt="paddy" />
          <h3>Paddy & Rice</h3>
          <p>High-quality rice grown naturally.</p>
        </div>

        <div className="card">
          <img src={chilli} alt="chilli" />
          <h3>Chilli</h3>
          <p>Fresh and spicy chillies.</p>
        </div>

        <div className="card">
          <img src={sugarcane} alt="sugarcane" />
          <h3>Sugarcane</h3>
          <p>Sweet and juicy sugarcane.</p>
        </div>

        <div className="card">
          <img src={pumpkin} alt="pumpkin" />
          <h3>Pumpkin</h3>
          <p>Organic fresh pumpkins.</p>
        </div>

        <div className="card">
          <img src={ragi} alt="ragi" />
          <h3>Ragi</h3>
          <p>Healthy millet rich in nutrients.</p>
        </div>

        <div className="card">
          <img src={banana} alt="banana" />
          <h3>Banana</h3>
          <p>Fresh bananas from farm.</p>
        </div>

        <div className="card">
          <img src={avocado} alt="avocado" />
          <h3>Avocado</h3>
          <p>Premium healthy avocados.</p>
        </div>

        <div className="card">
          <img src={jaggery} alt="jaggery" />
          <h3>Jaggery</h3>
          <p>Natural traditional sweetener.</p>
        </div>

      </div>

      {/* Form Section */}
      <div className="form-section">

        <h2>Buy Our Farm Products</h2>

        <p className="form-text">
          You can place an order by clicking on the link below.
        </p>

        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLScV49eM1NCp0YY65a4cIRAPcZeYL47rfV8VGsC7-s2rN1qkzQ/viewform"
          target="_blank"
          rel="noreferrer"
          className="form-button"
        >
          Place Order
        </a>

      </div>

      {/* Contact Section */}
      <div className="contact-section">

        <div className="contact-container">

          {/* Left Side */}
          <div className="contact-left">

            <h2>Contact Us</h2>

            <div className="contact-card">

              <p>
                <strong>Contact Number:</strong><br />
                9652-9832-62
              </p>

              <p>
                <strong>Address:</strong><br />
                13/132,<br />
                Gajula Kandriga Village,<br />
                Karveti Nagaram,<br />
                CD Kandriga Post,<br />
                Chittoor District,<br />
                Andhra Pradesh - 517582
              </p>

            </div>

          </div>

          {/* Right Side */}
          <div className="map-right">

            <iframe
  title="map"
  src="https://maps.google.com/maps?q=Gajula%20Kandriga%20Karvetinagaram&t=&z=13&ie=UTF8&iwloc=&output=embed"
  width="100%"
  height="600"
  style={{
    border: 0,
    borderRadius: "15px",
    width: "100%",
    minHeight: "600px"
  }}
  allowFullScreen=""
  loading="lazy"
></iframe>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;