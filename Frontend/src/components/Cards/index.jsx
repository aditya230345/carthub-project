import { useDispatch } from 'react-redux';
import { addToCartAsync } from "../../App/cartSlice.js";




  const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault(); 
  e.stopPropagation();
   
      console.log("Button clicked for product:", product._id);
    dispatch(addToCartAsync(product._id));
  };
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.imageurl} alt={product.productname} />
      </div>
      <div className="product-content">
        <span className="brand-tag">{product.brand}</span>
        <h3>{product.productname}</h3>
        <div className="rating">★ {product.rating} / 5</div>
        <div className="card-footer gap-2">
          <span className="price">${product.price}</span>
          <button onClick={(e) => handleAddToCart(e)} className="add-btn">Add to cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;