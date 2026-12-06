import React, { useState } from "react";
import { Badge, Button, Card } from "react-bootstrap";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const [imgFailed, setImgFailed] = useState(false);

  const quantity = getItemQuantity(product.name);
  const formattedPrice = Number(product.price || 0).toFixed(2);

  return (
    <Card className="product-card h-100 border-0 shadow-sm">
      <div className="product-image-wrap">
        {!imgFailed && product.imageLink ? (
          <Card.Img
            variant="top"
            src={product.imageLink}
            alt={product.name}
            className="product-image"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="product-image-fallback">
            <i className="bi bi-box-seam fs-1 text-muted" />
          </div>
        )}
        {product.category && (
          <Badge bg="light" text="dark" className="product-category-badge">
            {product.category}
          </Badge>
        )}
      </div>

      <Card.Body className="d-flex flex-column p-3">
        <Card.Title className="fs-6 fw-semibold mb-1" title={product.name}>
          {product.name}
        </Card.Title>
        <div className="text-muted small mb-3">
          {product.subtitle || product.category || "General"}
        </div>

        <div className="mt-auto d-flex align-items-center justify-content-between gap-2">
          <span className="fs-5 fw-bold text-dark">${formattedPrice}</span>

          {quantity === 0 ? (
            <Button
              variant="success"
              size="sm"
              className="rounded-pill px-3 d-flex align-items-center gap-1"
              onClick={() => addItem(product)}
            >
              <i className="bi bi-plus-lg" />
              Add
            </Button>
          ) : (
            <div className="qty-stepper d-inline-flex align-items-center rounded-pill border">
              <Button
                variant="link"
                size="sm"
                className="text-dark px-2 py-0 text-decoration-none"
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => updateQuantity(product.name, quantity - 1)}
              >
                <i className="bi bi-dash" />
              </Button>
              <span className="px-2 fw-semibold small">{quantity}</span>
              <Button
                variant="link"
                size="sm"
                className="text-success px-2 py-0 text-decoration-none"
                aria-label={`Increase quantity of ${product.name}`}
                onClick={() => updateQuantity(product.name, quantity + 1)}
              >
                <i className="bi bi-plus" />
              </Button>
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
