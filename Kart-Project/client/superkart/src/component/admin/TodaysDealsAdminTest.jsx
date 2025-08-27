import React from "react";
import { Container, Alert } from "react-bootstrap";

const TodaysDealsAdminTest = () => {
  return (
    <Container className="py-4">
      <Alert variant="success">
        <h4>Today's Deals Admin - Test Component</h4>
        <p>If you can see this, the route is working correctly!</p>
        <p>Backend API Status: Testing...</p>
      </Alert>
    </Container>
  );
};

export default TodaysDealsAdminTest;
