import React from 'react'
import { FaStar, FaUndo, FaMask } from "react-icons/fa";

import chennai from "../homepageimages/chennai.jpg";
import delhi from "../homepageimages/delhi.jpg";
import mubai from "../homepageimages/mubai.jpg";
import hyderabad from "../homepageimages/hyderabad.jpg";
import flight from '../homepageimages/flight.png'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Button } from 'react-bootstrap';
import '../component/homebody.css';
import airportimg from '../homepageimages/airport.jpg';
import { useNavigate } from 'react-router-dom';



function HomeBody() {

  const routes = [
    { city: "Chennai", price: 70, img: chennai },
    { city: "Mumbai", price: 90, img: delhi },
    { city: "Hyderabad", price: 85, img: mubai },
    { city: "New Delhi", price: 150, img: hyderabad },
  ];
const navigar=useNavigate();
  

  return (
    <>
      <div
        className="hero-section"
        style={{
          backgroundImage: `url(${airportimg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '500px',
          position: 'relative',
          color: 'white'
        }}
      >
        <div className="overlay"></div>
        <Container id="cont1" className="h-100 d-flex flex-column align-items-center text-center">

          <h1 className="fw-bold mb-4">Best deals are waiting for you</h1>

          {/* Search Bar */}
          <div className="cta-card">
            <p>Plan your beautiful flight journey now</p>
            <Button className="cta-btn" onClick={()=>navigar("/myflight")}>
              <span>→</span>
            </Button>
          </div>

        </Container>
      </div>

      <div className="popularcity">
        <h2>Popular Routes</h2>
        <div className="route-container">
          {routes.map((route, index) => (
            <div className="route-card" key={index}>
              <img src={route.img} alt={route.city} />
              <div className="route-info">
                <h3>{route.city}</h3>
                <p>From ${route.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>



{/* features box */}
     <div className="features">
      <div className="feature">
        <FaStar className="feature-icon" />
        <h3>Guarantee of the best price</h3>
        <p>
          We offer only the best deals. If you find the same flight cheaper elsewhere, contact us!
        </p>
      </div>

      <div className="feature">
        <FaUndo className="feature-icon" />
        <h3>Refunds & cancellations</h3>
        <p>
          Your flight got cancelled? We have you covered with our instant refund services.
        </p>
      </div>

      <div className="feature">
        <FaMask className="feature-icon" />
        <h3>Covid-19 information</h3>
        <p>
          Read about all the travel restrictions due to Covid-19 that may affect your flight.
        </p>
      </div>
    </div>




 {/* footer */}
    <div>
      {/* Sky Blue Offer Box */}
      <section className="offer-section">
        <div className="offer-content">
          <h2>Get our new mobile app and book flights with 10% discount!</h2>
          <p>
            Download our new SkyPlane app and have control of your trips in your pocket.
            With our app you’ll get secret deals and extra booking discounts.
          </p>
          <button>Download in Mobile Store</button>
        </div>
        <div className="offer-image">
          <img
            src={flight}
            alt="Airplane"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-left">
          <h2>FindMyFlight</h2>
        </div>
        <div className="footer-right">
          <h3>Help</h3>
          <ul>
            <li>FAQ</li>
            <li>Customer Service</li>
            <li>How to Guides</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </footer>
    </div>
    </>
  )
}

export default HomeBody