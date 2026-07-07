import React from "react";

function Certificates() {

  const certificates = [
    "HTML & CSS",
    "JavaScript",
    "React JS",
    "Node.js",
    "Bootstrap",
    "MySQL",
  ];

  return (
    <section id="certificates" className="py-5">

      <div className="container">

        <h1 className="text-center fw-bold">
          My Certificates
        </h1>

        <p className="text-center text-muted mb-5">
          Courses and certifications I have completed.
        </p>

        <div className="row">

          {certificates.map((certificate, index) => (

            <div className="col-md-4 mb-4" key={index}>

              <div className="card shadow text-center p-4 h-100">

                <h3>{certificate}</h3>

                <p className="text-muted">
                  Successfully completed certification in {certificate}.
                </p>

                <button className="btn btn-primary">
                  View Certificate
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Certificates;