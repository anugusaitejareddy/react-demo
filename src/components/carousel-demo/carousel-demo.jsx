import React, { useEffect } from "react";
import axios from "axios";

function CarouselDemo() {
  const [product, setProduct] = React.useState({
    id: 0,
    title: null,
    image: null,
    description: null,
    category: null,
    price: 0,
    rating: { rate: 0, count: 0 },
  });

  let productId = React.useRef(1);
  let thread = React.useRef(null);

  function loadProductManually(id) {
    if (id > 20) {
      id = 1;
      productId.current = 1;
    }
    if (id < 1) {
      id = 20;
      productId.current = 20;
    }

    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => setProduct(response.data));
  }

  function loadProductAuto() {
    productId.current = productId.current + 1;
    if (productId.current > 20) productId.current = 1;

    if (productId.current < 1) productId.current = 20;

    axios
      .get(`https://fakestoreapi.com/products/${productId.current}`)
      .then((response) => setProduct(response.data));
  }

  function handleNextClick() {
    productId.current = productId.current + 1;
    loadProductManually(productId.current);
  }

  function handlePreviousClick() {
    productId.current = productId.current - 1;
    loadProductManually(productId.current);
  }

  function handleTrackBarChange(e) {
    productId.current = e.target.value;
    loadProductManually(productId.current);
  }

  function handlePlayClick() {
    thread.current = setInterval(loadProductAuto, 4000);
  }

  function handlePauseClick() {
    clearInterval(thread.current);
  }

  useEffect(() => {
    loadProductManually(productId.current);
  }, []);

  return (
    <div>
      <div className="container-fluid d-flex justify-content-center align-items-center">
        <div className="card w-50 mt-4 p-2">
          <div className="card-header text-center" style={{ height: "100px" }}>
            {product.title}
          </div>
          <div className="card-body row">
            <div className="col-1 d-flex justify-content-center align-items-center">
              <button
                className="bi bi-chevron-left btn btn-dark"
                onClick={handlePreviousClick}
              ></button>
            </div>
            <div className="col-10 position-relative">
              <div className="position-absolute end-0 top-0 badge bg-danger rounded rounded-circle p-2 fs-6">
                {product.price.toLocaleString("en-us", {
                  style: "currency",
                  currency: "USD",
                })}
              </div>
              <img src={product.image} width="100%" height="300" />
              <div className="mt-3">
                <input
                  className="form-range"
                  type="range"
                  name="trackBar"
                  id="trackBar"
                  min="1"
                  max="20"
                  value={productId.current}
                  onChange={handleTrackBarChange}
                />
              </div>
            </div>
            <div className="col-1 d-flex justify-content-center align-items-center">
              <button
                className="bi bi-chevron-right btn btn-dark"
                onClick={handleNextClick}
              ></button>
            </div>
          </div>
          <div className="card-footer text-center">
            <button
              className="btn btn-success bi bi-play-fill"
              onClick={handlePlayClick}
            ></button>
            <button
              className="btn btn-danger mx-2 bi bi-pause-fill"
              onClick={handlePauseClick}
            ></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarouselDemo;
