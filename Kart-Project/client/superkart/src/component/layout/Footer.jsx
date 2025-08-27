import React, { useEffect } from "react";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaClock,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaShippingFast,
  FaUndo
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { getAllCategories } from "../../store/features/categorySlice";
import { useDispatch, useSelector } from "react-redux";

const Footer = () => {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.category.categories);

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  return (
    <footer className='enhanced-footer'>
      <div className='footer-main'>
        <div className='container'>
          <div className='footer-grid'>
            <div className='footer-section'>
              <h3 className='footer-title'>About SuperKart</h3>
              <p className='footer-description'>
                SuperKart is your trusted destination for quality products at unbeatable prices. 
                We bring you the best deals with a seamless shopping experience and exceptional customer service.
              </p>
              <div className='social-icons'>
                <a href='https://facebook.com/superkart' target='_blank' rel='noopener noreferrer' className='social-link facebook'>
                  <FaFacebookF />
                </a>
                <a href='https://twitter.com/superkart' target='_blank' rel='noopener noreferrer' className='social-link twitter'>
                  <FaTwitter />
                </a>
                <a href='https://instagram.com/superkart' target='_blank' rel='noopener noreferrer' className='social-link instagram'>
                  <FaInstagram />
                </a>
                <a href='https://linkedin.com/company/superkart' target='_blank' rel='noopener noreferrer' className='social-link linkedin'>
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            <div className='footer-section'>
              <h3 className='footer-title'>Customer Service</h3>
              <ul className='footer-links'>
                <li><Link to="/help" className='footer-link'>Help Center</Link></li>
                <li><Link to="/shipping" className='footer-link'>Shipping Info</Link></li>
                <li><Link to="/returns" className='footer-link'>Returns & Exchanges</Link></li>
                <li><Link to="/size-guide" className='footer-link'>Size Guide</Link></li>
                <li><Link to="/faq" className='footer-link'>FAQ</Link></li>
              </ul>
            </div>

            <div className='footer-section'>
              <h3 className='footer-title'>Quick Links</h3>
              <ul className='footer-links'>
                <li><Link to="/" className='footer-link'>Home</Link></li>
                <li><Link to="/products" className='footer-link'>All Products</Link></li>
                <li><Link to="/about" className='footer-link'>About Us</Link></li>
                <li><Link to="/contact" className='footer-link'>Contact</Link></li>
                <li><Link to="/privacy" className='footer-link'>Privacy Policy</Link></li>
                <li><Link to="/terms" className='footer-link'>Terms of Service</Link></li>
              </ul>
            </div>

            <div className='footer-section'>
              <h3 className='footer-title'>Contact Info</h3>
              <div className='contact-info'>
                <div className='contact-item'>
                  <FaMapMarkerAlt className='contact-icon' />
                  <div>
                    <p>123 Commerce Street</p>
                    <p>Business District, NY 10001</p>
                  </div>
                </div>
                <div className='contact-item'>
                  <FaEnvelope className='contact-icon' />
                  <div>
                    <p>support@superkart.com</p>
                    <p>sales@superkart.com</p>
                  </div>
                </div>
                <div className='contact-item'>
                  <FaPhone className='contact-icon' />
                  <div>
                    <p>+1 (800) 123-4567</p>
                    <p>+1 (800) 123-4568</p>
                  </div>
                </div>
                <div className='contact-item'>
                  <FaClock className='contact-icon' />
                  <div>
                    <p>Mon-Fri: 9 AM - 6 PM</p>
                    <p>Sat-Sun: 10 AM - 4 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='footer-bottom'>
        <div className='container'>
          <div className='footer-bottom-content'>
            <p>&copy; {new Date().getFullYear()} SuperKart. All rights reserved.</p>
            <div className='payment-methods'>
              <span>We Accept:</span>
              <div className='payment-icons'>
                <span>💳</span>
                <span>🏦</span>
                <span>📱</span>
                <span>💰</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
