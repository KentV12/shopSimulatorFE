import React from "react";
import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="app-footer border-top py-4 mt-5">
      <Container className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 text-muted small">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-bag-check-fill text-success" />
          <span className="fw-semibold text-dark">ShopSimulator</span>
          <span>&middot; React + Spring Boot Template</span>
        </div>
        <div>API Proxy: <code>http://localhost:8080</code></div>
      </Container>
    </footer>
  );
}

export default Footer;
