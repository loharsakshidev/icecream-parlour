import React from 'react'
import Card from './Card'

const Products = ({ products }) => {
  return (
    <>

     {/* Hero Section */}

      

        <div className="container text-center">

          

          <p className="lead mt-3">

            Discover fresh flavours, premium ingredients
            and irresistible ice creams made with love.

          </p>

          

        </div>

      

      {/* Products */}

      <div className="container my-5">

        <h2 className="text-center mb-5 fw-bold">

          Our Best Sellers

        </h2>

        <div className="row g-4 justify-content-center">

          {

            products.map((p, i) => (

              <div
                className="col-lg-3 col-md-4 col-sm-6 d-flex justify-content-center"
                key={i}
              >

                <Card prod={p} />

              </div>

            ))

          }

        </div>

      </div>

      {/* Footer Banner */}

      <div className="container mb-5">

        <div className="alert alert-warning text-center p-4">

          <h4>

            🍨 Freshly Made Everyday

          </h4>

          <p className="mb-0">

            100% Fresh Ingredients | Home Delivery Available | Family Combos

          </p>

        </div>

      </div>

    </>
  )
}

export default Products