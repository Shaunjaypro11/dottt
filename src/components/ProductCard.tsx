type Product = {
  name: string
  price: number
  discount: string
  rating: string
  location: string
  image: string
  badgeLeft: string
  badgeRight: string
}

const ProductCard = ({ product }: { product: Product }) => {

  return (
    <div className="card product-card">

      <div className="image-wrapper">

        <img
          src={product.image}
          alt={product.name}
        />

        <div className="badge left">
          {product.badgeLeft}
        </div>

        <div className="badge right">
          {product.badgeRight}
        </div>

      </div>

      <div className="card-content">

        <h3 className="product-title">
          {product.name}
        </h3>

        <div className="price-row">
          <span className="price">₱{product.price}</span>
          <span className="discount">{product.discount}</span>
        </div>

        <div className="meta">
          <span className="rating">{product.rating}</span>
          <span className="location">{product.location}</span>
        </div>

        <div className="actions">

          <div className="quantity-box">

            <button
              type="button"
              className="qty-btn minus"
            >
              −
            </button>

            <input
              type="number"
              className="qty-input"
              defaultValue={1}
              min={1}
            />

            <button
              type="button"
              className="qty-btn plus"
            >
              +
            </button>

          </div>

          <button className="buy-btn">
            Buy
          </button>

          <button className="add-cart-btn">
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  )
}

export default ProductCard