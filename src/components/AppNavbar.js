import React from "react";
import { Badge, Button, Container, Dropdown, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function AppNavbar() {
  const { isAuthenticated, username, openAuthModal, logout } = useAuth();
  const { itemCount, openCart } = useCart();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  return (
    <Navbar expand="lg" sticky="top" className="app-navbar border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-bold">
          <span className="brand-icon-badge">
            <i className="bi bi-bag-check-fill" />
          </span>
          <span className="brand-title">ShopSimulator</span>
        </Navbar.Brand>

        <div className="d-flex align-items-center gap-2 order-lg-3">
          <Button
            variant="outline-dark"
            className="position-relative cart-trigger-btn d-flex align-items-center gap-2"
            onClick={openCart}
            aria-label="Open shopping cart"
          >
            <i className="bi bi-cart3 fs-5" />
            <span className="d-none d-sm-inline">Cart</span>
            {itemCount > 0 && (
              <Badge bg="success" pill className="cart-count-badge">
                {itemCount}
              </Badge>
            )}
          </Button>

          {isAuthenticated ? (
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="light"
                id="user-menu-toggle"
                className="d-flex align-items-center gap-2 border rounded-pill px-3"
              >
                <i className="bi bi-person-circle text-success fs-5" />
                <span className="d-none d-md-inline fw-medium">{username}</span>
              </Dropdown.Toggle>

              <Dropdown.Menu className="shadow-sm border-0 mt-2">
                <Dropdown.Header className="small text-muted">
                  Signed in as <strong>{username}</strong>
                </Dropdown.Header>
                <Dropdown.Item as={Link} to="/account">
                  <i className="bi bi-receipt me-2" />
                  Account &amp; Orders
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleSignOut} className="text-danger">
                  <i className="bi bi-box-arrow-right me-2" />
                  Sign out
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : (
            <div className="d-flex align-items-center gap-2">
              <Button
                variant="link"
                className="text-decoration-none text-dark fw-medium px-2"
                onClick={() => openAuthModal("login")}
              >
                Sign in
              </Button>
              <Button
                variant="success"
                className="rounded-pill px-3 d-none d-sm-inline-block"
                onClick={() => openAuthModal("register")}
              >
                Register
              </Button>
            </div>
          )}

          <Navbar.Toggle aria-controls="main-navbar-nav" className="ms-1" />
        </div>

        <Navbar.Collapse id="main-navbar-nav" className="order-lg-2">
          <Nav className="ms-lg-4 me-auto gap-lg-2 my-2 my-lg-0">
            <Nav.Link as={NavLink} to="/" end>
              Shop
            </Nav.Link>
            {isAuthenticated && (
              <Nav.Link as={NavLink} to="/account">
                Orders
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
