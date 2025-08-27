import React, { useState, useEffect } from "react";
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Button, 
  Form, 
  Modal, 
  Table, 
  Badge, 
  Alert,
  Spinner,
  InputGroup
} from "react-bootstrap";
import { 
  FaEdit, 
  FaTrash, 
  FaPlus, 
  FaFire, 
  FaSearch, 
  FaTag,
  FaSave,
  FaTimes
} from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { api, privateApi } from "../services/api";
import "./AdminStyles.css";

const TodaysDealsAdmin = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [dealsProducts, setDealsProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [originalPrice, setOriginalPrice] = useState(0);

  useEffect(() => {
    fetchAllProducts();
    fetchDealsProducts();
  }, []);

  const fetchAllProducts = async () => {
    try {
      console.log("Fetching all products...");
      const response = await api.get("/products/all");
      console.log("Products response:", response.data);
      setAllProducts(response.data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    }
  };

  const fetchDealsProducts = async () => {
    try {
      setLoading(true);
      console.log("Fetching deals products...");
      const response = await api.get("/products/todays-deals");
      console.log("Deals response:", response.data);
      setDealsProducts(response.data.data);
    } catch (error) {
      console.error("Error fetching deals:", error);
      toast.error("Failed to fetch today's deals");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToDeal = async () => {
    if (!selectedProduct) {
      toast.error("Please select a product");
      return;
    }
    
    if (!discountPercentage || discountPercentage <= 0 || discountPercentage > 100) {
      toast.error("Please enter a valid discount percentage (1-100)");
      return;
    }

    if (!originalPrice || originalPrice <= 0) {
      toast.error("Please enter a valid original price");
      return;
    }

    try {
      const updateData = {
        id: selectedProduct.id,
        name: selectedProduct.name,
        brand: selectedProduct.brand,
        price: parseFloat(selectedProduct.price) || 0,
        originalPrice: parseFloat(originalPrice) || parseFloat(selectedProduct.price) || 0,
        discountPercentage: parseInt(discountPercentage) || 0,
        isOnSale: true,
        inventory: parseInt(selectedProduct.inventory) || 0,
        description: selectedProduct.description || "",
        category: selectedProduct.category
      };

      console.log("Sending update data:", updateData);
      const response = await privateApi.put(`/product/${selectedProduct.id}/update`, updateData);
      console.log("Update response:", response.data);
      
      toast.success("Product added to Today's Deals!");
      setShowAddModal(false);
      setSelectedProduct(null);
      setDiscountPercentage(0);
      setOriginalPrice(0);
      
      // Refresh the deals list
      fetchDealsProducts();
    } catch (error) {
      console.error("Error adding product to deals:", error);
      console.error("Error response:", error.response?.data);
      const errorMessage = error.response?.data?.message || "Failed to add product to deals";
      toast.error(errorMessage);
    }
  };

  const handleRemoveFromDeal = async (productId) => {
    try {
      const product = dealsProducts.find(p => p.id === productId);
      const updateData = {
        ...product,
        originalPrice: null,
        discountPercentage: 0,
        isOnSale: false
      };

      console.log("Removing from deals:", updateData);
      await privateApi.put(`/product/${productId}/update`, updateData);
      
      toast.success("Product removed from Today's Deals!");
      fetchDealsProducts();
    } catch (error) {
      console.error("Error removing product from deals:", error);
      toast.error("Failed to remove product from deals");
    }
  };

  const handleEditDeal = (product) => {
    setSelectedProduct(product);
    setDiscountPercentage(parseInt(product.discountPercentage) || 0);
    setOriginalPrice(parseFloat(product.originalPrice) || parseFloat(product.price) || 0);
    setShowAddModal(true);
  };

  const calculateDiscountedPrice = (originalPrice, discountPercentage) => {
    if (!originalPrice || !discountPercentage) return originalPrice;
    return (originalPrice - (originalPrice * discountPercentage / 100)).toFixed(2);
  };

  const calculateSavings = (originalPrice, discountPercentage) => {
    if (!originalPrice || !discountPercentage) return 0;
    return (originalPrice * discountPercentage / 100).toFixed(2);
  };

  const filteredProducts = allProducts.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const availableProducts = filteredProducts.filter(product => 
    !dealsProducts.some(deal => deal.id === product.id)
  );

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">
            <FaFire className="text-danger me-2" />
            Manage Today's Deals
          </h2>
          <p className="text-muted">Add or remove products from today's deals section</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => setShowAddModal(true)}
          className="d-flex align-items-center"
        >
          <FaPlus className="me-2" />
          Add Product to Deals
        </Button>
      </div>

      {/* Current Deals */}
      <Card className="mb-4">
        <Card.Header className="bg-warning text-dark">
          <h5 className="mb-0">
            <FaTag className="me-2" />
            Current Deals ({dealsProducts.length})
          </h5>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <div className="text-center py-4">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2">Loading deals...</p>
            </div>
          ) : dealsProducts.length === 0 ? (
            <Alert variant="info" className="text-center">
              <FaTag size={48} className="mb-3 d-block mx-auto text-muted" />
              No products in today's deals. Add some products to get started!
            </Alert>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Brand</th>
                  <th>Original Price</th>
                  <th>Discount</th>
                  <th>Sale Price</th>
                  <th>Savings</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {dealsProducts.map(product => (
                  <tr key={product.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <img 
                          src={product.images?.[0]?.imageUrl || "/images/placeholder.png"}
                          alt={product.name}
                          style={{ width: "50px", height: "50px", objectFit: "cover" }}
                          className="rounded me-3"
                          onError={(e) => {
                            e.target.src = "/images/placeholder.png";
                          }}
                        />
                        <div>
                          <strong>{product.name}</strong>
                          <br />
                          <small className="text-muted">ID: {product.id}</small>
                        </div>
                      </div>
                    </td>
                    <td>{product.brand}</td>
                    <td>₹{product.originalPrice || product.price}</td>
                    <td>
                      <Badge bg="danger">
                        {product.discountPercentage}% OFF
                      </Badge>
                    </td>
                    <td>
                      <strong className="text-success">
                        ₹{calculateDiscountedPrice(product.originalPrice || product.price, product.discountPercentage)}
                      </strong>
                    </td>
                    <td>
                      <span className="text-success">
                        Save ₹{calculateSavings(product.originalPrice || product.price, product.discountPercentage)}
                      </span>
                    </td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm" 
                        className="me-2"
                        onClick={() => handleEditDeal(product)}
                      >
                        <FaEdit />
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => handleRemoveFromDeal(product.id)}
                      >
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Add/Edit Product Modal */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedProduct?.isOnSale ? "Edit Deal" : "Add Product to Today's Deals"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {!selectedProduct?.isOnSale && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Search Products</Form.Label>
                <InputGroup>
                  <InputGroup.Text>
                    <FaSearch />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search by product name or brand..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Select Product</Form.Label>
                <div style={{ maxHeight: "200px", overflowY: "auto", border: "1px solid #dee2e6", borderRadius: "0.375rem" }}>
                  {availableProducts.length === 0 ? (
                    <div className="p-3 text-center text-muted">
                      No products found
                    </div>
                  ) : (
                    availableProducts.map(product => (
                      <div 
                        key={product.id}
                        className={`p-2 border-bottom cursor-pointer ${selectedProduct?.id === product.id ? 'bg-primary text-white' : ''}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          setSelectedProduct(product);
                          setOriginalPrice(parseFloat(product.price) || 0);
                          setDiscountPercentage(0);
                        }}
                      >
                        <div className="d-flex align-items-center">
                          <img 
                            src={product.images?.[0]?.imageUrl || "/images/placeholder.png"}
                            alt={product.name}
                            style={{ width: "40px", height: "40px", objectFit: "cover" }}
                            className="rounded me-3"
                            onError={(e) => {
                              e.target.src = "/images/placeholder.png";
                            }}
                          />
                          <div>
                            <strong>{product.name}</strong>
                            <br />
                            <small>{product.brand} - ₹{product.price}</small>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Form.Group>
            </>
          )}

          {selectedProduct && (
            <>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Original Price (₹)</Form.Label>
                    <Form.Control
                      type="number"
                      step="0.01"
                      value={originalPrice || 0}
                      onChange={(e) => setOriginalPrice(parseFloat(e.target.value) || 0)}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Discount Percentage (%)</Form.Label>
                    <Form.Control
                      type="number"
                      min="1"
                      max="100"
                      value={discountPercentage || 0}
                      onChange={(e) => setDiscountPercentage(parseInt(e.target.value) || 0)}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {originalPrice > 0 && discountPercentage > 0 && (
                <Alert variant="info">
                  <strong>Deal Preview:</strong>
                  <br />
                  Original Price: ₹{originalPrice}
                  <br />
                  Discount: {discountPercentage}% OFF
                  <br />
                  Sale Price: ₹{calculateDiscountedPrice(originalPrice, discountPercentage)}
                  <br />
                  Customer Saves: ₹{calculateSavings(originalPrice, discountPercentage)}
                </Alert>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => {
            setShowAddModal(false);
            setSelectedProduct(null);
            setDiscountPercentage(0);
            setOriginalPrice(0);
          }}>
            <FaTimes className="me-2" />
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleAddToDeal}
            disabled={!selectedProduct || discountPercentage <= 0}
          >
            <FaSave className="me-2" />
            {selectedProduct?.isOnSale ? "Update Deal" : "Add to Deals"}
          </Button>
        </Modal.Footer>
      </Modal>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Container>
  );
};

export default TodaysDealsAdmin;
