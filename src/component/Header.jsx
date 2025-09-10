import 'bootstrap/dist/css/bootstrap.min.css';
import Helping from '../homepageimages/help.png';
import Flighticons from '../homepageimages/flight.png';
import '../component/header.css';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { Link } from "react-router-dom";


function Header() {
  return (
    <Navbar bg="white" expand="lg" className="shadow-sm py-3">
      <Container className="d-flex justify-content-between align-items-center ">
        {/* Brand / Logo */}
        <Navbar.Brand as={Link} to="/" className="fw-bold brand-text">
          FINDMYFLIGHT
        </Navbar.Brand>

        {/* Right Side Menu */}
        <Nav className="align-items-center">
          <Nav.Link as={Link} to="/">
            <img src={Helping} alt="Help" className="nav-icon" /> Help
          </Nav.Link>
          <Nav.Link as={Link} to="/myflight">
            <img src={Flighticons} alt="MyFlight" className="nav-icon" /> MyFlight
          </Nav.Link>
          <Button variant="outline-dark" className="mx-2">Sign Up</Button>
          <Button variant="dark">Log In</Button>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;
