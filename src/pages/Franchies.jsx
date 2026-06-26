import React from "react";
import "./Franchies.css";

function Franchise() {
  return (
    <div className="franchise-container">

      {/* Hero Section */}

      <section
        className="franchise-hero"
        style={{
          backgroundImage:
            "url('https://www.stefanofaita.com/wp-content/uploads/2023/02/sundae-a-la-creme-glacee-maison-.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >

        <div className="hero-overlay">

          <div className="hero-content">

            <h1>Own Your Dream Ice Cream Parlour</h1>

            <p>
              Join our growing family and build a successful
              business with complete support and guidance.
            </p>

            <button>Apply Now</button>

          </div>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="why-us">

        <h2>Why Choose Us?</h2>

        <div className="cards">

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=500&q=80"
              alt="Premium Quality"
            />

            <h3>Premium Quality</h3>

            <p>
              Fresh ingredients and delicious flavours.
            </p>

          </div>

          <div className="card">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKMr3x4KwMuTbD01n1lwfMLSHcnptQwB5j46el-dJhn90CeQM78--TT9M&s=10"
              alt="Business"
            />

            <h3>Profitable Business</h3>

            <p>
              High customer demand and excellent returns.
            </p>

          </div>

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=500&q=80"
              alt="Support"
            />

            <h3>Complete Support</h3>

            <p>
              Training, marketing and operational support.
            </p>

          </div>

        </div>

      </section>

      {/* Investment */}

      <section className="investment">

        <h2>Franchise Details</h2>

        <div className="investment-box">

          <div>

            <h3>Investment</h3>

            <p>₹5 - ₹10 Lakhs</p>

          </div>

          <div>

            <h3>Area Required</h3>

            <p>300 - 500 sq.ft</p>

          </div>

          <div>

            <h3>ROI</h3>

            <p>12 - 18 Months</p>

          </div>

        </div>

      </section>

      {/* Store */}

      <section className="store-section">

        <div className="store-image">

          <img
            src="https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=900&q=80"
            alt="Ice Cream Store"
          />

        </div>

        <div className="store-content">

          <h2>Start Your Own Store</h2>

          <p>

            We provide store setup guidance, staff
            training and continuous support to help
            you grow your business.

          </p>

        </div>

      </section>

      {/* Contact */}

      <section className="contact-section">

        <h2>Become A Franchise Partner</h2>

        <form className="franchise-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <input
            type="text"
            placeholder="City"
          />

          <textarea
            rows="5"
            placeholder="Tell us about your plan"
          ></textarea>

          <button type="submit">

            Submit

          </button>

        </form>

      </section>

    </div>
  );
}

export default Franchise;