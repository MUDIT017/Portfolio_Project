import React from "react";
import heroImage from "../assets/Picture/mypic.jpeg";

function Home() {
  return (
    <>
      <section
        id="home"
        className="container"
        style={{ paddingTop: "120px", paddingBottom: "80px" }}
      >
        <div className="row align-items-center">

          {/* Left Side */}

          <div className="col-lg-6">

            <h5 className="text-primary fw-bold">
              HELLO, I'M
            </h5>

            <h1 className="display-2 fw-bold mt-3">
              Mudit Singh
            </h1>

            <h2 className="text-secondary mb-4">
              Full Stack Web Developer
            </h2>

            <p className="lead text-muted">
              I design and develop responsive, modern and user-friendly
              websites using HTML, CSS, Bootstrap, JavaScript, React,
              Node.js and Express.js.
            </p>

            <div className="mt-4">

              <button className="btn btn-primary btn-lg me-3">
                Hire Me
              </button>

              <a
                href="/resume.pdf"
                className="btn btn-outline-dark btn-lg"
                download
              >
                Download CV
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div className="col-lg-6 text-center mt-5 mt-lg-0">

            <img
              src={heroImage}
              alt="Profile"
              className="img-fluid rounded-circle shadow-lg"
              style={{
                width: "500px",
                height: "500px",
                objectFit: "cover",
              }}
            />

          </div>

        </div>
      </section>
    </>
  );
}

export default Home;