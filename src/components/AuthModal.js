import React, { useEffect, useState } from "react";
import { Alert, Button, Form, Modal, Nav, Spinner } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

function AuthModal() {
  const { authModalOpen, authModalMode, setAuthModalMode, closeAuthModal, login, register } =
    useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isRegister = authModalMode === "register";

  useEffect(() => {
    setError("");
    if (!authModalOpen) {
      setPassword("");
      setConfirmPassword("");
    }
  }, [authModalOpen, authModalMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setError("Please enter both a username and password.");
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        await register({ username: trimmedUser, password });
        setPassword("");
        setConfirmPassword("");
      } else {
        await login({ username: trimmedUser, password });
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal show={authModalOpen} onHide={closeAuthModal} centered>
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold">
          {isRegister ? "Create an account" : "Welcome back"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="pt-2">
        <Nav
          variant="pills"
          className="auth-mode-tabs p-1 rounded-pill bg-light mb-4"
          activeKey={authModalMode}
          onSelect={(key) => key && setAuthModalMode(key)}
        >
          <Nav.Item className="flex-fill text-center">
            <Nav.Link eventKey="login" className="rounded-pill">
              Sign in
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="flex-fill text-center">
            <Nav.Link eventKey="register" className="rounded-pill">
              Register
            </Nav.Link>
          </Nav.Item>
        </Nav>

        {error && (
          <Alert variant="danger" className="py-2 small">
            {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="auth-username">
            <Form.Label className="small fw-semibold">Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username or email"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={submitting}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="auth-password">
            <Form.Label className="small fw-semibold">Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
              required
            />
          </Form.Group>

          {isRegister && (
            <Form.Group className="mb-3" controlId="auth-confirm-password">
              <Form.Label className="small fw-semibold">Confirm password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Re-enter password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={submitting}
                required
              />
            </Form.Group>
          )}

          <Button
            variant="success"
            type="submit"
            className="w-100 rounded-pill py-2 mt-2 fw-semibold"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                {isRegister ? "Creating account..." : "Signing in..."}
              </>
            ) : isRegister ? (
              "Create account"
            ) : (
              "Sign in"
            )}
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default AuthModal;
