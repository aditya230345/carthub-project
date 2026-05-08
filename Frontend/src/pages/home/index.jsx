import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row"
import Col from "react-bootstrap/esm/Col"
import ShopPage from "../../components/shoppingPage";


const Home = () =>{
    return(
        <>
        <section className="page-1 ">
            <Container>
                <Row className="">
                    <Col xs={12} md={10} lg={9}>
                <div className="card p-4 p-md-5">
                <p className="text-muted small fw-bold mb-3">
            Build a Modern E-Commerce Experience with React
          </p>
          <h1 className="display-3 fw-bold title mb-4">
            Build e-commerce storefront with routing and checkout flow.
          </h1>
          <p className="txt text-secondary">
            This platform includes advanced product listings, smart filtering, 
            detailed product pages, a dynamic shopping cart, and a secure 
            checkout system with billing and payment integration.
          </p>
                </div>
                </Col>
                </Row>
            </Container>
        </section>

        <section className="page-2">
        <ShopPage/>
        </section>
        </>
    )
};

export default Home;