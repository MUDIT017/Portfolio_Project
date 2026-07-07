import React from "react";
import {
  FaLaptopCode,
  FaPaintBrush,
  FaMobileAlt
} from "react-icons/fa";

function Services() {
  return (
    <section id="services" className="py-5 bg-light">

      <div className="container">

        <h1 className="text-center fw-bold">
          My Services
        </h1>

        <p className="text-center text-muted mb-5">
          What I can do for you.
        </p>

        <div className="row">

          <div className="col-md-4 mb-4">

            <div className="card shadow text-center p-4 h-100">

              <FaLaptopCode
                size={60}
                className="text-primary mx-auto mb-3"
              />

              <h3>Web Development</h3>

              <p className="text-muted">
                Responsive websites using HTML, CSS,
                Bootstrap, React and Node.js.
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow text-center p-4 h-100">

              <FaPaintBrush
                size={60}
                className="text-success mx-auto mb-3"
              />

              <h3>UI Design</h3>

              <p className="text-muted">
                Modern, clean and attractive user interfaces
                for web applications.
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow text-center p-4 h-100">

              <FaMobileAlt
                size={60}
                className="text-danger mx-auto mb-3"
              />

              <h3>Responsive Design</h3>

              <p className="text-muted">
                Mobile-friendly websites that work perfectly
                on all screen sizes.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Services;