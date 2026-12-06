import React, { useCallback, useEffect, useState } from "react";
import { Alert, Badge, Button, Card, Col, Container, Row, Spinner, Table } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authApi, purchaseApi } from "../services/api";

function AccountPage() {
  const { token, username, logout, openAuthModal } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);

  const loadAccountData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      // Verify active JWT via POST /account
      await authApi.verifyAccount(token);
      setVerified(true);

      // Fetch order history via POST /purchase/history
      if (username) {
        const history = await purchaseApi.getHistory(username);
        setOrders(Array.isArray(history) ? history : []);
      }
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        logout(true);
        openAuthModal("login");
        navigate("/", { replace: true });
        return;
      }
      setError(err.message || "Unable to load account details.");
    } finally {
      setLoading(false);
    }
  }, [token, username, logout, openAuthModal, navigate]);

  useEffect(() => {
    loadAccountData();
  }, [loadAccountData]);

  const totalSpent = orders.reduce((sum, order) => sum + Number(order.price || 0), 0);

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  return (
    <Container className="py-4">
      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold mb-1">Account &amp; Order History</h1>
          <p className="text-muted small mb-0">
            Manage your session and review purchases recorded by the backend.
          </p>
        </div>

        <div className="d-flex gap-2">
          <Button
            variant="outline-secondary"
            size="sm"
            className="rounded-pill px-3"
            onClick={loadAccountData}
            disabled={loading}
          >
            <i className="bi bi-arrow-clockwise me-1" />
            Refresh
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            className="rounded-pill px-3"
            onClick={handleSignOut}
          >
            <i className="bi bi-box-arrow-right me-1" />
            Sign out
          </Button>
        </div>
      </div>

      {/* Account Summary Cards */}
      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="d-flex align-items-center gap-3">
              <div className="account-stat-icon bg-success-subtle text-success">
                <i className="bi bi-person-badge fs-4" />
              </div>
              <div className="min-w-0">
                <div className="small text-muted">Signed in as</div>
                <div className="fw-bold text-truncate">{username || "User"}</div>
                {verified && (
                  <Badge bg="success" pill className="mt-1 fw-normal">
                    JWT Verified
                  </Badge>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="d-flex align-items-center gap-3">
              <div className="account-stat-icon bg-primary-subtle text-primary">
                <i className="bi bi-receipt fs-4" />
              </div>
              <div>
                <div className="small text-muted">Total Orders</div>
                <div className="fs-4 fw-bold">{orders.length}</div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="d-flex align-items-center gap-3">
              <div className="account-stat-icon bg-warning-subtle text-warning-emphasis">
                <i className="bi bi-wallet2 fs-4" />
              </div>
              <div>
                <div className="small text-muted">Total Spent</div>
                <div className="fs-4 fw-bold">${totalSpent.toFixed(2)}</div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="rounded-3">
          <i className="bi bi-exclamation-circle-fill me-2" />
          {error}
        </Alert>
      )}

      {/* Orders Table */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white py-3 border-bottom d-flex justify-content-between align-items-center">
          <span className="fw-semibold">Recent Purchases</span>
          <Badge bg="light" text="dark" className="border">
            POST /purchase/history
          </Badge>
        </Card.Header>
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="success" />
              <div className="text-muted small mt-2">Loading order history...</div>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-5 px-3">
              <i className="bi bi-bag fs-1 text-muted d-block mb-2" />
              <h6 className="fw-semibold mb-1">No orders recorded yet</h6>
              <p className="text-muted small mb-3">
                Completed checkouts will appear here once saved by the backend.
              </p>
              <Button as={Link} to="/" variant="success" size="sm" className="rounded-pill px-4">
                Start Shopping
              </Button>
            </div>
          ) : (
            <Table responsive hover className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th className="ps-4">Order ID</th>
                  <th>Customer</th>
                  <th className="text-end pe-4">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="ps-4 fw-semibold">#{order.id}</td>
                    <td>{order.username}</td>
                    <td className="text-end pe-4 fw-semibold">
                      ${Number(order.price || 0).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default AccountPage;
