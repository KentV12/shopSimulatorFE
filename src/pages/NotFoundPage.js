import React from "react";
import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <Container className="py-5 text-center">
      <div className="py-5">
        <h1 className="display-4 fw-bold text-success">404</h1>
        <h2 className="h4 fw-semibold mb-2">Page not found</h2>
        <p className="text-muted mb-4">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button as={Link} to="/" variant="success" className="rounded-pill px-4">
          Back to Store
        </Button>
      </div>
    </Container>
  );
}

export default NotFoundPage;
