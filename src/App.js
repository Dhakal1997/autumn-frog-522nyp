import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const selectedPageHandler = (selectedPage) => {
    if (
      selectedPage >= 1 &&
      selectedPage <= products.length &&
      selectedPage !== page
    )
      setPage(selectedPage);
  };

  const fetchProducts = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=100");
    const data = await res.json();
    if (data && data.products) {
      setProducts(data.products);
    }

    console.log(data);
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <div className="App">
      <h3>Api+paginatiom</h3>
      {products.length > 0 && (
        <div className="products">
          {products.slice(page * 10 - 10, page * 10).map((prod, index) => {
            return (
              <span key={prod.id} className="products__singles">
                <img src={prod.images[0]} alt={prod.title} />
                <span>{prod.title.split(" ")[0]}</span>
              </span>
            );
          })}
        </div>
      )}
      {products.length > 0 && (
        <div className="pagination">
          <span
            className={page > 1 ? "" : "pagination__disable"}
            onClick={() => selectedPageHandler(page - 1)}
          >
            ←
          </span>
          {[...Array(products.length / 10)].map((_, i) => {
            return (
              <span
                key={i}
                className={page === i + 1 ? "pagination__selected" : ""}
                onClick={() => selectedPageHandler(i + 1)}
              >
                {i + 1}
              </span>
            );
          })}
          <span
            className={page < products.length / 10 ? "" : "pagination__disable"}
            onClick={() => selectedPageHandler(page + 1)}
          >
            →
          </span>
        </div>
      )}
    </div>
  );
}
