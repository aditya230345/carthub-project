import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { fetchProductsAsync } from "../../App/productSlice"; 

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartEntries = useSelector((state) => state.cart?.items || []);
  const allProducts = useSelector((state) => state.products?.items || []);


  useEffect(() => {
    if (allProducts.length === 0) {
      dispatch(fetchProductsAsync());
    }
  }, [dispatch, allProducts.length]);

  const cartWithDetails = cartEntries.map((cartItem) => {
    const productInfo = allProducts.find((p) => p._id === cartItem.productId);
    return { ...cartItem, details: productInfo };
  }).filter(item => item.details); 

  
  const totalAmount = cartWithDetails.reduce((acc, item) => acc + Number(item.details?.price || 0), 0);


  return (
    <div className="cart-page-wrapper mt-5">
      <Container>
        <div className="cart-main-card card-shadow p-5 mb-5 bg-white rounded-5">
          
          <h4 className=" text-start">Review your selected items</h4>

          {cartWithDetails.length === 0 ? (
            <div className="text-start py-2">
              <p>Add products from the shop page to continue.</p>
              <Link to="/"><button className="browse-btn mt-3">Browse Products</button></Link>
            </div>
          ) : (
            <div>
              <hr className="mb-4" />

             
              {cartWithDetails.map((item, index) => (
                <Row key={index} className="align-items-center mb-3 border-bottom pb-3 cart-item-row">
                  
                 
                  <Col xs={3} md={2} className="text-center">
                    <img 
                      src={item.details.imageurl} 
                      alt={item.details.productname} 
                      className="img-fluid rounded cart-item-img" 
                      style={{ maxHeight: '80px', objectFit: 'cover' }} 
                    />
                  </Col>

                  
                  <Col xs={6} md={7}>
                    <h5 className="mb-1">{item.details.productname}</h5>
                    <p className="text-muted mb-0">{item.details.brand}</p>
                    <small className="text-success">In Stock</small>
                  </Col>

          
                  <Col xs={3} md={3} className="text-end">
                    <h4 className="price-tag">${item.details.price}</h4>
                  </Col>
                
                </Row>
              ))}

              
              <div className="mt-5 border-top pt-4">
                <Row className="align-items-center">
                  <Col>
                    <h3>Total Amount:</h3>
                  </Col>
                  <Col className="text-end">
                    <h2 className="text-success price-total">${totalAmount.toFixed(2)}</h2>
                  </Col>
                </Row>
                
                <div className="text-center mt-4">
                  <button 
                    onClick={() => navigate("/checkout")} 
                    className="checkout-btn-carthub"
                  >
                    Continue to checkout
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Cart;