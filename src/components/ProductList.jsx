import React , {useContext} from 'react'
import { ProductContext } from '../context/ProductContext'
function ProductList() {
    let {products} = useContext(ProductContext)
  return (
    <div className="container mt-4">
      <h3 className="mb-3">Product List</h3>
      <div className="row">
        {products.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card h-100">
              <img src={product.image} className="card-img-top p-4" style={{ height: "250px", objectFit: "contain" }} alt={product.title} />
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">${product.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList