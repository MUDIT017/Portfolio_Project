import React from "react";
import aboutImage from "../assets/aboutpic.jpeg";

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">

        <h1 className="text-center fw-bold mb-2">About Me</h1>
        <p className="text-center text-muted mb-5">
          Learn more about my background and experience.
        </p>

        <div className="row align-items-center">

          <div className="col-lg-5 mb-4">
            <img
              src={aboutImage}
              alt="About"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-7">

            <h2 className="fw-bold mb-3">
              Full Stack Web Developer
            </h2>

            <p className="text-muted">
              I'm <strong>Mudit Singh</strong>, a passionate Full Stack
              Developer with knowledge of HTML, CSS, JavaScript, Bootstrap,
              React, Node.js, Express.js and MySQL. I love building responsive,
              modern and user-friendly web applications.
            </p>

            <div className="row mt-4">

              <div className="col-md-6">

                <p><strong>Name :</strong> Mudit Singh</p>

                <p><strong>Email :</strong> muditsingh1718@gmail.com</p>

                <p><strong>Phone :</strong> 9569627709</p>

              </div>

              <div className="col-md-6">

                <p><strong>Experience :</strong> Fresher</p>

                <p><strong>Location :</strong> Lucknow, India</p>

                <p><strong>Freelance :</strong> Available</p>

              </div>

            </div>

            <a
              href="/resume.pdf"
              download
              className="btn btn-primary mt-3"
            >
              Download Resume
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;