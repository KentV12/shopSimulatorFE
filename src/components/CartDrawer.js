import React from "react";
import { Badge, Button, ListGroup, Offcanvas, Spinner } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function CartDrawer() {
  const { isAuthenticated } = useAuth();
  const {
    items,
    isOpen,
    checkingOut,
    itemCount,
    subtotal,
    tax,
    taxRate,
    total,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    checkout,
  } = useCart();

  return (
    <Offcanvas show={isOpen} onHide={closeCart} placement="end" className="cart-drawer">
      <Offcanvas.Header closeButton className="border-bottom">
        <Offcanvas.Title className="d-flex align-items-center gap-2 fw-bold">
          <i className="bi bi-cart3 text-success" />
          Shopping Cart
          {itemCount > 0 && (
            <Badge bg="success" pill>
              {itemCount}
            </Badge>
          )}
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column p-0">
        {items.length === 0 ? (
          <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center p-4">
            <div className="empty-cart-icon mb-3">
              <i className="bi bi-bag-x fs-1 text-muted" />
            </div>
            <h5 className="fw-semibold mb-1">Your cart is empty</h5>
            <p className="text-muted small mb-4">
              Browse the catalog and add items to simulate a checkout.
            </p>
            <Button variant="success" className="rounded-pill px-4" onClick={closeCart}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="px-3 py-2 border-bottom bg-light d-flex justify-content-between align-items-center">
              <span className="small text-muted">
                {items.length} unique {items.length === 1 ? "item" : "items"}
              </span>
              <Button
                variant="link"
                size="sm"
                className="text-danger text-decoration-none p-0"
                onClick={clearCart}
              >
                Clear cart
              </Button>
            </div>

            <ListGroup variant="flush" className="flex-grow-1 overflow-auto">
              {items.map((item) => (
                <ListGroup.Item key={item.name} className="px-3 py-3">
                  <div className="d-flex gap-3 align-items-center">
                    <img
                      src={item.imageLink}
                      alt={item.name}
                      className="cart-item-thumb rounded"
                    />
                    <div className="flex-grow-1 min-w-0">
                      <div className="fw-semibold text-truncate">{item.name}</div>
                      <div className="text-muted small">
                        ${Number(item.price).toFixed(2)} each
                      </div>
                      <div className="d-flex align-items-center justify-content-between mt-2">
                        <div className="qty-stepper d-inline-flex align-items-center rounded-pill border">
                          <Button
                            variant="link"
                            size="sm"
                            className="text-dark px-2 py-0 text-decoration-none"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.name, item.quantity - 1)}
                          >
                            <i className="bi bi-dash" />
                          </Button>
                          <span className="px-2 small fw-semibold">{item.quantity}</span>
                          <Button
                            variant="link"
                            size="sm"
                            className="text-success px-2 py-0 text-decoration-none"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.name, item.quantity + 1)}
                          >
                            <i className="bi bi-plus" />
                          </Button>
                        </div>

                        <div className="d-flex align-items-center gap-2">
                          <span className="fw-bold">
                            ${(Number(item.price) * item.quantity).toFixed(2)}
                          </span>
                          <Button
                            variant="link"
                            size="sm"
                            className="text-muted p-0"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeItem(item.name)}
                          >
                            <i className="bi bi-trash" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>

            <div className="border-top p-3 bg-light">
              <div className="d-flex justify-content-between small text-muted mb-1">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between small text-muted mb-2">
                <span>Estimated Tax ({Math.round(taxRate * 100)}%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between fw-bold fs-5 mb-3 pt-2 border-top">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Button
                variant="success"
                size="lg"
                className="w-100 rounded-pill d-flex align-items-center justify-content-center gap-2"
                disabled={checkingOut}
                onClick={checkout}
              >
                {checkingOut ? (
                  <>
                    <Spinner animation="border" size="sm" />
                    Processing...
                  </>
                ) : isAuthenticated ? (
                  <>
                    <i className="bi bi-lock-fill" />
                    Checkout
                  </>
                ) : (
                  <>
                    <i className="bi bi-box-arrow-in-right" />
                    Sign in to Checkout
                  </>
                )}
              </Button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default CartDrawer;
