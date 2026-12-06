import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  InputGroup,
  Placeholder,
  Row,
} from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import mockProducts, { enhanceBackendProduct } from "../data/mockProducts";
import { productApi } from "../services/api";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usingDemoData, setUsingDemoData] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    setUsingDemoData(false);
    try {
      const data = await productApi.getAll();
      setProducts(Array.isArray(data) ? data.map(enhanceBackendProduct) : []);
    } catch (err) {
      setError(err.message || "Failed to load products from backend.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleLoadDemo = () => {
    setProducts(mockProducts);
    setUsingDemoData(true);
    setError("");
  };

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name?.toLowerCase().includes(query) ||
        product.category?.toLowerCase().includes(query) ||
        product.subtitle?.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }
    return sorted;
  }, [products, searchQuery, selectedCategory, sortBy]);

  return (
    <Container className="py-4">
      {/* Storefront Hero */}
      <section className="hero-banner rounded-4 p-4 p-md-5 mb-4">
        <Row className="align-items-center g-4">
          <Col lg={7}>
            <Badge bg="success" className="rounded-pill px-3 py-2 mb-3 fw-normal">
              <i className="bi bi-lightning-charge-fill me-1" />
              Spring Boot Storefront Template
            </Badge>
            <h1 className="display-6 fw-bold mb-2 text-dark">
              Fresh essentials, ready to simulate.
            </h1>
            <p className="text-muted mb-0">
              Browse products served from <code>/products</code>, manage your cart, and
              test JWT authentication and checkout flows against your Spring Boot backend.
            </p>
          </Col>
          <Col lg={5}>
            <InputGroup size="lg" className="shadow-sm rounded-pill overflow-hidden bg-white">
              <InputGroup.Text className="bg-white border-0 ps-3">
                <i className="bi bi-search text-muted" />
              </InputGroup.Text>
              <Form.Control
                type="search"
                placeholder="Search products or categories..."
                aria-label="Search products"
                className="border-0 shadow-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <Button
                  variant="link"
                  className="text-muted text-decoration-none pe-3"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <i className="bi bi-x-lg" />
                </Button>
              )}
            </InputGroup>
          </Col>
        </Row>
      </section>

      {/* Backend connection status / Demo mode banners */}
      {error && (
        <Alert
          variant="warning"
          className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 rounded-3"
        >
          <div>
            <div className="fw-semibold">
              <i className="bi bi-exclamation-triangle-fill me-2" />
              Backend not reachable
            </div>
            <div className="small">{error}</div>
          </div>
          <div className="d-flex gap-2 flex-shrink-0">
            <Button variant="outline-dark" size="sm" onClick={loadProducts}>
              <i className="bi bi-arrow-clockwise me-1" />
              Retry
            </Button>
            <Button variant="success" size="sm" onClick={handleLoadDemo}>
              Preview Demo Catalog
            </Button>
          </div>
        </Alert>
      )}

      {usingDemoData && (
        <Alert
          variant="info"
          className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 py-2 rounded-3"
        >
          <span className="small">
            <i className="bi bi-info-circle-fill me-2" />
            Viewing local demo catalog. Start <code>shopSimulatorBE</code> and reconnect to
            load live data.
          </span>
          <Button variant="outline-primary" size="sm" onClick={loadProducts}>
            Reconnect
          </Button>
        </Alert>
      )}

      {/* Filter & Sort Controls */}
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Category filters">
          {categories.map((category) => (
            <Button
              key={category}
              size="sm"
              variant={selectedCategory === category ? "success" : "outline-secondary"}
              className="rounded-pill px-3"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="d-flex align-items-center gap-2">
          <span className="text-muted small text-nowrap">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </span>
          <Form.Select
            size="sm"
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ width: "auto" }}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A–Z</option>
          </Form.Select>
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Col key={index}>
              <Card className="h-100 border-0 shadow-sm">
                <div className="product-image-fallback" />
                <Card.Body>
                  <Placeholder as={Card.Title} animation="glow">
                    <Placeholder xs={7} />
                  </Placeholder>
                  <Placeholder as={Card.Text} animation="glow">
                    <Placeholder xs={4} />
                  </Placeholder>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <Placeholder xs={3} />
                    <Placeholder.Button variant="success" xs={4} />
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 border">
          <i className="bi bi-search fs-1 text-muted d-block mb-2" />
          <h5 className="fw-semibold">No products found</h5>
          <p className="text-muted small mb-3">
            {products.length === 0
              ? "No products are loaded yet."
              : "Try adjusting your search or category filter."}
          </p>
          {products.length > 0 && (
            <Button
              variant="outline-success"
              size="sm"
              className="rounded-pill px-3"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
            >
              Reset Filters
            </Button>
          )}
        </div>
      ) : (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {filteredProducts.map((product) => (
            <Col key={product.name}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default HomePage;
