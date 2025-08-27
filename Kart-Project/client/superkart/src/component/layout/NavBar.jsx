import React, { useEffect } from "react";
import { Container, Navbar, Nav, NavDropdown, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch, FaHome, FaCog, FaFire } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { getUserCart } from "../../store/features/cartSlice";
import { logoutUser } from "../services/AuthService";

const NavBar = () => {
  const dispatch = useDispatch();

  const userRoles = useSelector((state) => state.auth.roles);
  const userId = localStorage.getItem("userId");
  const cart = useSelector((state) => state.cart);

  const handleLogout = () => {
    logoutUser();
  };

  useEffect(() => {
    if (userId) {
      dispatch(getUserCart(userId));
    }
  }, [dispatch, userId]);

  return (
    <Navbar 
      expand='lg' 
      sticky='top' 
      className='nav-bg shadow-sm'
      style={{
        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
        padding: '1rem 0'
      }}
    >
      <Container>
        <Navbar.Brand to={"/"} as={Link} className="brand-logo">
          <span className='shop-home'>
            🛒 SuperKart.com
          </span>
        </Navbar.Brand>

        <Navbar.Toggle className="custom-toggler" />

        <Navbar.Collapse>
          <Nav className='me-auto'>
            <Nav.Link to={"/"} as={Link} className="nav-item-custom">
              <FaHome className="me-2" />
              Home
            </Nav.Link>
            <Nav.Link to={"/products"} as={Link} className="nav-item-custom">
              <FaSearch className="me-2" />
              All Products
            </Nav.Link>
          </Nav>

          {userRoles.includes("ROLE_ADMIN") && (
            <Nav className='me-auto'>
              <NavDropdown 
                title={
                  <span className="admin-dropdown">
                    <FaCog className="me-2" />
                    Admin Panel
                  </span>
                }
                className="admin-dropdown-container"
              >
                <NavDropdown.Item
                  to={"/add-product"}
                  as={Link}
                  className="dropdown-item-custom"
                >
                  <FaCog className="me-2" />
                  Manage Products
                </NavDropdown.Item>
                <NavDropdown.Item
                  to={"/admin/todays-deals"}
                  as={Link}
                  className="dropdown-item-custom"
                >
                  <FaFire className="me-2" />
                  Manage Today's Deals
                </NavDropdown.Item>
                <NavDropdown.Item
                  to={"/admin/orders"}
                  as={Link}
                  className="dropdown-item-custom"
                >
                  <FaCog className="me-2" />
                  View Orders
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          )}

          <Nav className='ms-auto d-flex align-items-center'>
            <NavDropdown 
              title={
                <span className="account-dropdown">
                  <FaUser className="me-2" />
                  Account
                </span>
              }
              className="account-dropdown-container"
            >
              {userId ? (
                <>
                  <NavDropdown.Item
                    to={`/user-profile/${userId}/profile`}
                    as={Link}
                    className="dropdown-item-custom"
                  >
                    <FaUser className="me-2" />
                    My Account
                  </NavDropdown.Item>

                  <NavDropdown.Divider />

                  <NavDropdown.Item 
                    to={"#"} 
                    onClick={handleLogout}
                    className="dropdown-item-custom logout-item"
                  >
                    🚪 Logout
                  </NavDropdown.Item>
                </>
              ) : (
                <>
                  <NavDropdown.Item to={"/register"} as={Link} className="dropdown-item-custom">
                    📝 Register
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item to={"/login"} as={Link} className="dropdown-item-custom">
                    🔑 Login
                  </NavDropdown.Item>
                </>
              )}
            </NavDropdown>

            {userId && (
              <Link
                to={`/user/${userId}/my-cart`}
                className='nav-link cart-link position-relative ms-3'
              >
                <FaShoppingCart className='shopping-cart-icon' size={20} />
                {cart.items.length > 0 && (
                  <Badge 
                    bg="danger" 
                    className="cart-badge position-absolute"
                    style={{
                      top: '-8px',
                      right: '-8px',
                      fontSize: '0.75rem'
                    }}
                  >
                    {cart.items.length}
                  </Badge>
                )}
              </Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
