import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Badge, Button, Spinner } from "react-bootstrap";
import { FaFire, FaClock, FaTag, FaShoppingCart } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/features/cartSlice";
import { toast } from "react-toastify";
import { api } from "../services/api";

const TodaysDeals = () => {
  const [dealsProducts, setDealsProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchTodaysDeals();
  }, []);

  const fetchTodaysDeals = async () => {
    try {
      setLoading(true);
      const response = await api.get("/products/todays-deals");
      setDealsProducts(response.data.data);
      setError(null);
    } catch (error) {
      console.error("Error fetching today's deals:", error);
      setError("Failed to fetch today's deals");
      toast.error("Failed to load today's deals");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      const resultAction = await dispatch(addToCart({ productId, quantity: 1 }));
      if (addToCart.fulfilled.match(resultAction)) {
        toast.success("Product added to cart!");
      } else {
        toast.error("Failed to add product to cart");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add product to cart");
    }
  };

  const calculateSavings = (originalPrice, discountPercentage) => {
    if (!originalPrice || !discountPercentage) return 0;
    return (originalPrice * discountPercentage / 100).toFixed(2);
  };

  const calculateDiscountedPrice = (originalPrice, discountPercentage) => {
    if (!originalPrice || !discountPercentage) return originalPrice;
    return (originalPrice - (originalPrice * discountPercentage / 100)).toFixed(2);
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading Today's Deals...</p>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="text-center py-5">
        <h3 className="text-danger">Oops! Something went wrong</h3>
        <p>{error}</p>
        <Button variant="primary" onClick={fetchTodaysDeals}>
          Try Again
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Header Section */}
      <div className="deals-header text-center mb-5">
        <div className="d-flex justify-content-center align-items-center mb-3">
          <FaFire className="text-danger me-2" size={40} />
          <h1 className="display-4 mb-0 text-gradient">Today's Deals</h1>
          <FaFire className="text-danger ms-2" size={40} />
        </div>
        <p className="lead text-muted">
          <FaClock className="me-2" />
          Limited time offers - Don't miss out on these amazing deals!
        </p>
        <div className="deals-countdown">
          <Badge bg="danger" className="px-3 py-2 fs-6">
            <FaClock className="me-1" />
            Limited Time Only!
          </Badge>
        </div>
      </div>

      {dealsProducts.length === 0 ? (
        <div className="text-center py-5">
          <FaTag size={80} className="text-muted mb-3" />
          <h3 className="text-muted">No Deals Available Right Now</h3>
          <p className="text-muted">Check back later for amazing deals!</p>
        </div>
      ) : (
        <>
          <div className="deals-stats mb-4">
            <Row>
              <Col md={12}>
                <div className="bg-light p-3 rounded text-center">
                  <h5 className="mb-0">
                    <FaTag className="text-primary me-2" />
                    {dealsProducts.length} Hot Deals Available
                  </h5>
                </div>
              </Col>
            </Row>
          </div>

          <Row>
            {dealsProducts.map((product) => (
              <Col lg={4} md={6} sm={12} key={product.id} className="mb-4">
                <Card className="deals-card h-100 shadow-sm border-0">
                  <div className="position-relative">
                    <Card.Img
                      variant="top"
                      src={product.images && product.images.length > 0 
                        ? product.images[0].imageUrl 
                        : "/images/placeholder.png"}
                      style={{ height: "250px", objectFit: "cover" }}
                    />
                    {product.discountPercentage && (
                      <Badge 
                        bg="danger" 
                        className="position-absolute top-0 start-0 m-2 px-2 py-1"
                        style={{ fontSize: "0.9rem" }}
                      >
                        -{product.discountPercentage}% OFF
                      </Badge>
                    )}
                    <div className="deal-overlay position-absolute top-0 end-0 m-2">
                      <Badge bg="warning" text="dark" className="px-2 py-1">
                        <FaFire className="me-1" />
                        HOT DEAL
                      </Badge>
                    </div>
                  </div>
                  
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="h5 text-truncate" title={product.name}>
                      {product.name}
                    </Card.Title>
                    <Card.Text className="text-muted small mb-2">
                      Brand: {product.brand}
                    </Card.Text>
                    <Card.Text className="text-muted small flex-grow-1">
                      {product.description?.substring(0, 100)}...
                    </Card.Text>
                    
                    <div className="price-section mb-3">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <span className="h4 text-success mb-0">
                            ₹{calculateDiscountedPrice(product.originalPrice || product.price, product.discountPercentage)}
                          </span>
                          {product.originalPrice && product.discountPercentage && (
                            <span className="text-muted text-decoration-line-through ms-2">
                              ₹{product.originalPrice}
                            </span>
                          )}
                        </div>
                        {product.discountPercentage && (
                          <Badge bg="success" className="px-2 py-1">
                            Save ₹{calculateSavings(product.originalPrice || product.price, product.discountPercentage)}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="d-grid">
                      <Button
                        variant="primary"
                        onClick={() => handleAddToCart(product.id)}
                        className="btn-lg"
                      >
                        <FaShoppingCart className="me-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}
    </Container>
  );
};

export default TodaysDeals;
