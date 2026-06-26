import React from 'react'
import './StoreLocator.css'

import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa";

const StoreLocator = () => {
  return (
    <>

      <div className="container my-5">

        {/* Heading */}

        <div className="text-center mb-5">

          <h1 className="fw-bold">

            📍 Find Our Store

          </h1>

          <p className="lead">

            Visit Frozella Icecream Parlour and enjoy delicious ice creams.

          </p>

        </div>

        <div className="row g-4">

          {/* Left Side */}

          <div className="col-lg-5">

            <div className="storeCard shadow p-4">

              <h2 className="mb-4">

                🍦 Frozella Icecream Parlour

              </h2>

              <p>

                <FaMapMarkerAlt />

                <strong> Address</strong>

              </p>

              <address>

                Shop No. 420 <br />

                Sakshi's Mall <br />

                Pimpri Chinchwad <br />

                Pune - 411010

              </address>

              <hr />

              <p>

                <MdEmail />

                {" "}ceo@frozellaicecream.com

              </p>

              <p>

                <FaPhoneAlt />

                {" "}8989898978

              </p>

              <hr />

              <p>

                <FaClock />

                {" "}Mon - Sun : 10 AM - 11 PM

              </p>

              <div className="deliveryBox mt-4">

                🚚 Free Home Delivery Available

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="col-lg-7">

            <iframe

              className="mapStore"

              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.6239862289635!2d73.75057237525438!3d18.590983367019493!2m3!1f0!3f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2beb5315379ab%3A0x7745e38574812a65!2sWisdom%20Sprouts%20IT%20Training%20Hub%20%7C%20Java%2C%20Python%2C%20MERN%20Full%20Stack%20IT%20Courses!5e0!3m2!1sen!2sin!4v1781517764451!5m2!1sen!2sin"

              loading="lazy"

              referrerPolicy="no-referrer-when-downgrade"

              allowFullScreen

            ></iframe>

          </div>

        </div>

      </div>

    </>
  )
}

export default StoreLocator