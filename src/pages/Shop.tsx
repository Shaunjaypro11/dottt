import { useEffect } from "react"

import ProductCard from "../components/ProductCard"
import { bettaProducts } from "../data/products"

const Shop = () => {

  useEffect(() => {
    document.body.classList.add("shop-page")

    return () => {
      document.body.classList.remove("shop-page")
    }
  }, [])

  return (

    <div id="pageWrapper">

      <div className="shop-layout">

        {/* SIDEBAR */}
        <aside className="shop-sidebar">

          <h3 className="sidebar-title">
            Categories
          </h3>

          <ul className="sidebar-links">
            <li><a href="#betta">Betta Fish</a></li>
            <li><a href="#monster">Monster Fish</a></li>
            <li><a href="#accessories">Accessories</a></li>
            <li><a href="#foods">Fish Foods</a></li>
          </ul>

        </aside>


        {/* MAIN SHOP */}
        <main className="shop-main">

          <h2
            id="betta"
            className="category-title"
          >
            Betta Fish
          </h2>

          <div className="category-slider">

            <div className="gallery">

              {bettaProducts.map(product => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              ))}

            </div>

          </div>

        </main>

      </div>

    </div>

  )
}

export default Shop