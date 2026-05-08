import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useSelector } from "react-redux";

function Header() {
const cartItems = useSelector((state) => state.cart?.items || []);
  return (
    <Navbar expand="lg" className=" nav fixed-top top-0 ">
      <Container>
        <Navbar.Brand as={Link} to="/" className="logo">
          CartHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto nav-links">
            
            <Nav.Link as={Link} to="/">
              Shop
            </Nav.Link>

            
            <Nav.Link
              as={Link}
              to="/cart"
              className="position-relative"
            >
              Cart

              {cartItems.length > 0 && (
                <span className="cart-count-badge">
                  {cartItems.length}
                </span>
              )}
            </Nav.Link>

            <Nav.Link as={Link} to="/checkout">
              Checkout
            </Nav.Link>

            <Nav.Link as={Link} to="/admin">
              Admin
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;