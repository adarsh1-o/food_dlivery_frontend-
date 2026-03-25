import React from 'react';
import { Link } from 'react-router-dom';
import './OrderSuccessPage.css';

const OrderSuccessPage = () => {
  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-message">
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your order. Your food will be delivered soon.</p>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;