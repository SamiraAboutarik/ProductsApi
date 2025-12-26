import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import AppNavbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import SearchFilter from "./components/SearchFilter";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  return (
    <Router>
      <AppNavbar />

      <Container>
        <Routes>
          {/* PAGE LISTE */}
          <Route
            path="/products"
            element={
              <Row className="mt-4">
                <Col md={4}>
                  <SearchFilter />
                </Col>
                <Col md={8}>
                  <ProductList />
                </Col>
              </Row>
            }
          />

          {/* PAGE AJOUT */}
          <Route path="/add" element={<ProductForm />} />

          {/* PAGE EDIT avec paramètre id */}
          <Route path="/edit/:id" element={<ProductForm />} />

          {/* REDIRECTION PAR DÉFAUT */}
          <Route path="*" element={<Navigate to="/products" />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
