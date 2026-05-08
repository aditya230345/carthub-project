import { useEffect, useRef, useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
 

function CreateProduct() {
  const [products, setProducts] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [id, setId] = useState(null);
  const productname = useRef(null);
  const category = useRef(null);
  const brand = useRef(null);
  const price = useRef(null);
  const rating = useRef(null);
  const imageurl = useRef(null);
  const color = useRef(null);
  const features = useRef(null);
  const description = useRef(null);


const handleFetchProducts = () => {
  fetch('http://localhost:8000/api/products')
    .then(res => res.json())
    .then(({ data }) => setProducts(data))
    .catch(console.error)
}

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('submitting....');
    if (!productname.current.value) {
      return alert('productname is required!');
    }
    if (!category.current.value) {
      return alert('category is required!');
    }
     if (!brand.current.value) {
      return alert('brand is required!');
    }
     if (!price.current.value) {
      return alert('price is required!');
    }
     if (!rating.current.value) {
      return alert('rating is required!');
    }
     if (!imageurl.current.value) {
      return alert('imageurl is required!');
    }
     if (!color.current.value) {
      return alert('color is required!');
    }
      if (!features.current.value) {
      return alert('features is required!');
    }
       if (!description.current.value) {
      return alert('description is required!');
    }


    const data = {
      productname: productname.current.value,
        category: category.current.value,
          brand: brand.current.value,
            price: price.current.value,
              rating: rating.current.value,
                imageurl: imageurl.current.value,
                    color: color.current.value,
                        features: features.current.value,
                         description: description.current.value

    };

    
    if (!isEdit) {
      fetch('http://localhost:8000/api/products/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(res => res.json())
    .then(res2 => {
      if (res2 && res2?.status) {
        alert('Product is created successfully!!');
        productname.current.value = '';
        category.current.value = '';
        brand.current.value = '';
        price.current.value = '';
        rating.current.value = '';
        imageurl.current.value = '';
        color.current.value = '';
        features.current.value = '';
        description.current.value = '';
        handleFetchProducts();
      }
    })
    .catch(console.error);
     } else {
      fetch(`http://localhost:8000/api/products/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    }).then(res => res.json())
    .then(res2 => {
      if (res2 && res2?.status) {
        alert('Product is updated successfully!!');
        
        productname.current.value = '';
        category.current.value = '';
        brand.current.value = '';
        price.current.value = '';
        rating.current.value = '';
        imageurl.current.value = '';
        color.current.value = '';
        features.current.value = '';
        description.current.value = '';
        setIsEdit(false);
        setId(null);
        handleFetchProducts();
      }
    })
    .catch(console.error);
    }
  }

    useEffect(() => {
    handleFetchProducts();
  }, []);
  
   const handleFormEdit = (product) =>{
    console.log(product);
    productname.current.value = product.productname;
    category.current.value = product.category;
    brand.current.value = product.brand;
    price.current.value = product.price;
    rating.current.value = product.rating;
    imageurl.current.value = product.imageurl;
    color.current.value = product.color;
    features.current.value = product.features;
    description.current.value = product.description;
    setIsEdit(true);
    setId(product._id);

   }

   
    const handleDelete = (id) => {

    fetch(`http://localhost:8000/api/products/${id}`, {
      method: 'DELETE',
    })
    .then(res => res.json())
    .then(res2 => {
  
      if (res2.status === true || res2.status === 200) {
        alert("Product deleted successfully!!");
        handleFetchProducts(); 
      }
    })
    .catch(console.error);
  }


  return (
    <Container fluid className="admin-wrapper page-5">
      <Row className="g-4">
        
       
        <Col lg={6} md={12}>
          <Card className="border-0 shadow-sm p-4 rounded-4">
            <h2 className="fw-bold">{isEdit ? 'Update product' : 'Add new product'}</h2>
            <p className="text-muted">Manage the storefront catalog with create and update actions.</p>

            <Form onSubmit={handleFormSubmit}>
              <Row>
                <Col md={12} className="mb-3">
                  <Form.Label>Product name</Form.Label>
                  <Form.Control type="text" ref={productname} className="rounded-3 p-2" />
                </Col>
                
                <Col md={6} xs={12} className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Control type="text" ref={category} className="rounded-3 p-2" />
                </Col>
                
                <Col md={6} xs={12} className="mb-3">
                  <Form.Label>Brand</Form.Label>
                  <Form.Control type="text" ref={brand} className="rounded-3 p-2" />
                </Col>

                <Col md={6} xs={12} className="mb-3">
                  <Form.Label>Price</Form.Label>
                  <Form.Control type="number" ref={price} className="rounded-3 p-2" />
                </Col>
                
                <Col md={6} xs={12} className="mb-3">
                  <Form.Label>Rating</Form.Label>
                  <Form.Control type="number" ref={rating} className="rounded-3 p-2" />
                </Col>

                <Col md={12} className="mb-3">
                  <Form.Label>Image URL</Form.Label>
                  <Form.Control type="text" ref={imageurl} className="rounded-3 p-2" />
                </Col>

                <Col md={12} className="mb-3">
                  <Form.Label>Colors</Form.Label>
                  <Form.Control type="text" placeholder="Black, White" ref={color} className="rounded-3 p-2" />
                </Col>

                <Col md={12} className="mb-3">
                  <Form.Label>Features</Form.Label>
                  <Form.Control type="text" ref={features} className="rounded-3 p-2" />
                </Col>

                <Col md={12} className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control as="textarea" rows={3} ref={description} className="rounded-3 p-2" />
                </Col>
              </Row>
              
              <Button type="submit" variant="dark" className="w-100 py-3 mt-3 rounded-pill fw-bold" style={{backgroundColor: '#e6915b', border: 'none'}}>
                {isEdit ? 'Update product' : 'Add product'}
              </Button>
            </Form>
          </Card>
        </Col>

        <Col lg={6} md={12}>
          <Card className="border-0 shadow-sm p-4 rounded-4 h-100">
            <h2 className="fw-bold mb-4">Manage listed products</h2>
            <div className="product-list-container">
              {products.map((product) => (
                <div key={product._id} className="d-flex flex-column flex-sm-row justify-content-between align-items-center border-bottom py-3 gap-3">
                  <div className="d-flex align-items-center w-100">
                    <img 
                      src={product.imageurl} 
                      alt="product" 
                      className="rounded-circle me-3" 
                      style={{ width: '55px', height: '55px', objectFit: 'cover', backgroundColor: '#f8f9fa' }} 
                    />
                    <div>
                      <h5 className="mb-0 fw-bold">{product.productname}</h5>
                      <p className="text-muted small mb-0">
                        {product.category} • {product.brand} • <strong>${product.price}</strong>
                      </p>
                    </div>
                  </div>
                  
                  <div className="d-flex gap-2 w-100 justify-content-sm-end">
                    <Button variant="outline-primary" size="sm" className="px-3 rounded-pill" onClick={() => handleFormEdit(product)}>Edit</Button>
                    <Button variant="outline-danger" size="sm" className="px-3 rounded-pill" onClick={() => handleDelete(product._id)}>Delete</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>

      </Row>
    </Container>
  );
}

export default CreateProduct;

