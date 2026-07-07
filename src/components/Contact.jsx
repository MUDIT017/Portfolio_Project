import React from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaGlobe,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">

      <div className="container">

        <h1 className="text-center fw-bold">
          Contact Me
        </h1>

        <p className="text-center text-muted mb-5">
          Have a question or want to work together?
        </p>

        <div className="row">

          <div className="col-lg-4 mb-4">

            <div className="card shadow p-4 h-100">

              <h2>Get In Touch</h2>

              <p>
                <FaMapMarkerAlt className="text-primary me-2" />
                Lucknow, India
              </p>

              <p>
                <FaEnvelope className="text-primary me-2" />
                muditsingh1718@gmail.com
              </p>

              <p>
                <FaPhoneAlt className="text-primary me-2" />
                +91 9569627709
              </p>

              <p>
                <FaGlobe className="text-primary me-2" />
                github.com/MUDIT017
              </p>

            </div>

          </div>

          <div className="col-lg-8">

            <div className="card shadow p-4">

              <form>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>

                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    rows="6"
                    className="form-control"
                    placeholder="Write your message"
                  ></textarea>
                </div>

                <button className="btn btn-primary">
                  <FaPaperPlane className="me-2" />
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;