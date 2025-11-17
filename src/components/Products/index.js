import "./_products.scss";
// ...existing code...
import { useSelector } from "react-redux";

const Products = () => {
  const productData = useSelector((state) => state.Products.products);

  return (
    <div className="products-wrapper">
      {productData.map((product, index) => (
        <div key={index} className="product-card">
          <div className="product-image-container">
            <img src={product.img} alt={product.pName} />
          </div>
          <div className="product-info">
            <h5>
              <a href="#">{product.pName}</a>
            </h5>
            <p className="product-price">{product.pPrice}</p>
            <div className="product-rating">
              <i className="fas fa-star" />
              <i className="fas fa-star" />
              <i className="fas fa-star" />
              <i className="fas fa-star" />
              <i className="fas fa-star" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default Products;
