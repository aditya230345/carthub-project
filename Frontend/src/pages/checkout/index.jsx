import { useState } from "react";
import { useSelector } from "react-redux";
import { Container, Row, Col, Form } from "react-bootstrap";
import { Link } from "react-router-dom"; 

const Checkout = () => {
  const cartEntries = useSelector((state) => state.cart.items);
  const allProducts = useSelector((state) => state.products.items);

  const checkoutItems = cartEntries.map((cartItem) => {
    const productInfo = allProducts.find((p) => p._id === cartItem.productId);
    return { ...cartItem, details: productInfo };
  }).filter(item => item.details);

  const total = checkoutItems.reduce((acc, item) => acc + Number(item.details.price), 0);

  const [formData, setFormData] = useState({ 
    name: "",
    address: "",
    email: "",
    phone: "",
    city: "",
    pincode: "",
  });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const orderData = { ...formData, items: checkoutItems, totalAmount: total };
    console.log("Placing Order:", orderData);
    alert("Order Placed Successfully!");
  };

  return (
    
    <div className="cart-page-wrapper mt-5 pb-5"> 
      <Container>
        {checkoutItems.length === 0 ? (
     
          <div className="cart-main-card card-shadow p-5 bg-white rounded-5">
            <h4 className=" mb-3">No Items Ready for Checkout</h4>
            <p className="text-muted">Add products first, then come back to complete payment.</p>
            <Link to="/">
              <button className="browse-btn mt-3">Go to Shop</button>
            </Link>
          </div>
        ) : (
          <Row className="g-4">
          
            <Col lg={7}>
              <div className="cart-main-card card-shadow p-5 bg-white rounded-5">
                <h3 className="fw-bold mb-4">Shipping Details</h3>
                <Form onSubmit={handlePlaceOrder}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Full Name</Form.Label>
                    <Form.Control type="text" className="rounded-pill p-3 border-light bg-light" onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Email Address</Form.Label>
                    <Form.Control 
                      type="email" 
                      placeholder="name@example.com" 
                      className="rounded-pill p-3 border-light bg-light"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required 
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Shipping Address</Form.Label>
                    <Form.Control as="textarea" rows={3} className="rounded-4 p-3 border-light bg-light" onChange={(e) => setFormData({...formData, address: e.target.value})} required />
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-bold">City</Form.Label>
                        <Form.Control type="text" className="rounded-pill p-3 border-light bg-light" onChange={(e) => setFormData({...formData, city: e.target.value})} required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-bold">Pincode</Form.Label>
                        <Form.Control type="text" className="rounded-pill p-3 border-light bg-light" onChange={(e) => setFormData({...formData, pincode: e.target.value})} required />
                      </Form.Group>
                    </Col>
                  </Row>

                  <div className="mt-4 pt-4 border-top">
                    <small className="text-orange fw-bold">PAYMENT</small>
                    <h3 className="fw-bold mb-4">Choose payment method</h3>
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      <button type="button" className="payment-method-btn active">Credit / Debit Card</button>
                      <button type="button" className="payment-method-btn">UPI</button>
                      <button type="button" className="payment-method-btn">Cash on Delivery</button>
                    </div>
                    
                    <Form.Group className="mb-3"><Form.Label className="fw-bold">Card holder</Form.Label><Form.Control className="rounded-pill p-3 border-light bg-light" /></Form.Group>
                    <Form.Group className="mb-3"><Form.Label className="fw-bold">Card number</Form.Label><Form.Control className="rounded-pill p-3 border-light bg-light" /></Form.Group>
                    <Row>
                      <Col xs={6}><Form.Group className="mb-3"><Form.Label className="fw-bold">Expiry</Form.Label><Form.Control placeholder="MM/YY" className="rounded-pill p-3 border-light bg-light" /></Form.Group></Col>
                      <Col xs={6}><Form.Group className="mb-3"><Form.Label className="fw-bold">CVV</Form.Label><Form.Control placeholder="123" className="rounded-pill p-3 border-light bg-light" /></Form.Group></Col>
                    </Row>
                  </div>

                  <button type="submit" className="place-order-btn-dark mt-4">Place order</button>
                </Form>
              </div>
            </Col>

            {/* RIGHT SIDE: Order Summary Sidebar */}
            <Col lg={5}>
              <div className="cart-main-card card-shadow p-5 bg-white rounded-5 sticky-top">
                <h4 className="fw-bold mb-4">Order Summary</h4>
                <div className="checkout-item-list">
                  {checkoutItems.map((item, i) => (
                    <div key={i} className="d-flex justify-content-between mb-3 align-items-center">
                      <div className="d-flex align-items-center">
                        <img src={item.details.imageurl} width="40" className="rounded-3 me-2" alt="" />
                        <span className="small text-muted">{item.details.productname} x 1</span>
                      </div>
                      <span className="fw-bold">${item.details.price}</span>
                    </div>
                  ))}
                </div>
                <hr className="my-4" />
                <div className="d-flex justify-content-between mb-2 text-muted">
                  <span>Subtotal</span>
                  <span>${total}</span>
                </div>
                <div className="d-flex justify-content-between mb-2 text-muted">
                  <span>Shipping</span>
                  <span className="text-success fw-bold">Free</span>
                </div>
                <div className="d-flex justify-content-between mt-3">
                  <h4 className="fw-bold">Total:</h4>
                  <h4 className="text-success fw-bold">${total}</h4>
                </div>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Checkout;