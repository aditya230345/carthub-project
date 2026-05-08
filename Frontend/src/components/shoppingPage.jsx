import React, { useEffect, useState } from "react";
import ProductCard from "./Cards"; 
import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";

function ShopPage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBrand, setSelectedBrand] = useState("All");
  const [maxPrice, setMaxPrice] = useState(250);

  useEffect(() => {
    fetch('http://localhost:8000/api/products')
      .then(res => res.json())
      .then(({ data }) => setProducts(data))
      .catch(console.error);
  }, []);


 const filteredProducts = products.filter((item) => {
 
    const matchesSearch = item.productname?.toLowerCase().includes(searchTerm.toLowerCase());


    const matchesCategory = 
      selectedCategory === "All" || 
      item.category?.toLowerCase() === selectedCategory.toLowerCase();


    const matchesBrand = 
      selectedBrand === "All" || 
      item.brand?.toLowerCase() === selectedBrand.toLowerCase();

    const matchesPrice = item.price <= Number(maxPrice);

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  return (
    <Container fluid className="px-4 py-5 bg-light-gray">
      <Row className="g-4">
   
        <Col lg={3} md={4} sm={12}>
          <div className="filter-card shadow-sm">
            <h3 className="filter-main-title">Filters</h3>
            
            <div className="filter-group">
              <label>Search</label>
              <input 
                type="text" 
                placeholder="Search products" 
                className="filter-input" 
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label>Category</label>
              <select 
                className="filter-input" 
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Footwear">Footwear</option>
                <option value="Accessories">Accessories</option>
                <option value="Gadget">Gadget</option>
                 <option value="Tech">Tech</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Brand</label>
              <select className="filter-input"
              onChange={(e) => setSelectedBrand(e.target.value)}
              >
                <option>All</option>
                 <option value="Apple">Apple</option>
                <option value="Nike">Nike</option>
                <option value="Urban grid">Urban grid</option>
                <option value="Oneplus">Oneplus</option>
                <option value="MI">MI</option>
                
              </select>
            </div>

            <div className="filter-group">
              <label>Max price: ${maxPrice}</label>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                value={maxPrice}
                className="price-slider" 
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>
        </Col>

        <Col lg={9} md={8} sm={12}>
          <div className="product-content">
            <header className="product-header mb-4">
              <p className="label-orange">PRODUCT LISTING</p>
              <h2 className="listing-title">{filteredProducts.length} products available</h2>
            </header>

            <div className="product-grid">
              {filteredProducts.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ShopPage;