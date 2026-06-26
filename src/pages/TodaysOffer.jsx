import React from "react";
import "./TodaysOffer.css";

const TodaysOffer = () => {
  return (
    <div className="container my-5">

      {/* Heading */}

      <div className="text-center mb-5">

        <h1 className="offerTitle">🍦 Today's Special Offers 🍦</h1>

        <p className="lead">

          Freshly prepared flavours with exciting discounts.

        </p>

      </div>

      {/* Youtube */}

      <div className="row mb-5">

        <div className="col-12">

          <iframe
            className="youtubeVideo"
            src="https://www.youtube.com/embed/8Qbax_1szSs?si=Tyghu_KY16Xs54HZ"
            title="Ice Cream Video"
            frameBorder="0"
            allowFullScreen
          ></iframe>

        </div>

      </div>

      {/* Offer Cards */}

      <div className="row g-4 mb-5">

        <div className="col-md-4">

          <div className="offerCard">

            <img
              src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80"
              alt=""
              className="img-fluid"
            />

            <h3>Buy 1 Get 1 Free</h3>

            <p>

              On all medium size ice creams.

            </p>

          </div>

        </div>

        <div className="col-md-4">

          <div className="offerCard">

            <img
              src="https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=800&q=80"
              alt=""
              className="img-fluid"
            />

            <h3>30% OFF</h3>

            <p>

              Strawberry & Mango Specials.

            </p>

          </div>

        </div>

        <div className="col-md-4">

          <div className="offerCard">

            <img
              src="https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80"
              alt=""
              className="img-fluid"
            />

            <h3>Family Combo</h3>

            <p>

              4 Scoops + Toppings for ₹299.

            </p>

          </div>

        </div>

      </div>

      {/* Happy Hours */}

      <div className="happyHours mb-5">

        <h2>⏰ Happy Hours</h2>

        <p>

          Everyday 4 PM - 7 PM

        </p>

        <h4>

          Get Flat 25% OFF

        </h4>

      </div>

      {/* Gallery */}

      <h2 className="text-center mb-4">

        Our Best Sellers

      </h2>

      <div className="row g-4 mb-5">

        <div className="col-md-3">

          <img
            src="https://images.unsplash.com/photo-1514849302-984523450cf4?auto=format&fit=crop&w=800&q=80"
            className="galleryImg"
            alt=""
          />

        </div>

        <div className="col-md-3">

          <img
            src="https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=80"
            className="galleryImg"
            alt=""
          />

        </div>

        <div className="col-md-3">

          <img
            src="https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80"
            className="galleryImg"
            alt=""
          />

        </div>

        <div className="col-md-3">

          <img
            src="https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=800&q=80"
            className="galleryImg"
            alt=""
          />

        </div>

      </div>

      {/* Delivery */}

      <div className="deliveryBox">

        <h2>🚚 Free Home Delivery</h2>

        <p>

          Orders above ₹399.

        </p>

      </div>

    </div>
  );
};

export default TodaysOffer;