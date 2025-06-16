import React from "react";

const LabResults = () => {
  return (
    <>
      <div className="row">
        {/* Left Column */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="pet-details-profile mt-5">
              <img
                src="https://i.ibb.co/wNKhkgFk/images.jpg"
                alt="Max"
                className="pet-details-avatar border"
              />
              <h5 className="mb-1">Max</h5>
              <p className="text-muted mb-2">Patient ID: #12345</p>
              <small className="text-muted d-block">
                Golden Retriever / Male
              </small>
              <span className="badge text-bg-success mt-2 rounded-pill px-3">
                Active Patient
              </span>
            </div>
            <hr />
            <div className="pet-info mx-3">
              <h6>Today's Visit Details</h6>
              <div className="row">
                <div className="col-12 d-flex justify-content-between">
                  <div>
                    <span className="text-muted">Appointment ID:</span> <br />
                    <span className="fw-semibold">#AP123456</span>
                  </div>
                  <div>
                    <span className="text-muted">Visit Date:</span> <br />
                    <span className="fw-semibold">Oct 21, 2023</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pet-details-info">
              <span className="mb-3 text-muted">Visit Type</span> <br />
              <span className="fw-semibold">Regular Checkup</span>
            </div>
            <div className="pet-details-info mb-4">
              <span className="mb-3 text-muted">Symptoms</span> <br />
              <span className="fw-semibold">
                Eye irritation and mild discomfort in right eye
              </span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-md-8">
          <div className="ocular-exam-container card p-3">
            {/* Header with "Add New Test" Button */}
            {/* <div className="d-flex justify-content-between">
              <h5>Ocular Exam Findings</h5>
              <div className="dropdown">
                <button
                  className="btn dropdown-toggle fw-semibold"
                  type="button"
                  id="dropdownMenuButton1"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ backgroundColor: "#f3ff47" }}
                >
                  + Add New Test
                </button>
                <ul
                  className="dropdown-menu"
                  aria-labelledby="dropdownMenuButton1"
                >
                  <li>
                    <a className="dropdown-item" href="">
                      Visual Acuity
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Refraction
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Tonometry
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Pachymetry
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Keratometry
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Topography
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      OCT Macula
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      OCT Disc
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Visual Field Test
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Color Vision
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Contrast Sensitivity
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="">
                      Pupillary Examination
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <hr /> */}

            <div className="container mt-4">
              {/* Header with Add Test Button */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold">Ocular Exam Findings</h5>
                <div className="dropdown">
                  <button
                    className="btn dropdown-toggle fw-semibold"
                    type="button"
                    id="dropdownMenuButton1"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ backgroundColor: "#f3ff47" }}
                  >
                    + Add New Test
                  </button>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="dropdownMenuButton1"
                  >
                    {[
                      "Visual Acuity",
                      "Refraction",
                      "Tonometry",
                      "Pachymetry",
                      "Keratometry",
                      "Topography",
                      "OCT Macula",
                      "OCT Disc",
                      "Visual Field Test",
                      "Color Vision",
                      "Contrast Sensitivity",
                      "Pupillary Examination",
                    ].map((test, index) => (
                      <li key={index}>
                        <a className="dropdown-item" href="#">
                          {test}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <hr />

              {/* Visit Details */}

              {/* Visit Details */}
              <div className="bg-light rounded shadow-sm p-3 mb-4">
                <h6 className="fw-bold text-primary mb-3">
                  Today's Visit Details
                </h6>
                <div className="row">
                  <div className="col-md-6 mb-2">
                    <p className="mb-0 fw-semibold text-muted">Patient Name</p>
                    <p className="mb-2 text-dark">Max Johnson</p>

                    <p className="mb-0 fw-semibold text-muted">Visit Date</p>
                    <p className="mb-2 text-dark">April 15, 2025</p>

                    <p className="mb-0 fw-semibold text-muted">
                      Chief Complaint
                    </p>
                    <p className="mb-0 text-dark">
                      Excessive tearing in right eye
                    </p>
                  </div>
                  <div className="col-md-6 mb-2">
                    <p className="mb-0 fw-semibold text-muted">Species</p>
                    <p className="mb-2 text-dark">Canine</p>

                    <p className="mb-0 fw-semibold text-muted">Visit Type</p>
                    <p className="mb-2 text-dark">Ocular Examination</p>

                    <p className="mb-0 fw-semibold text-muted">
                      Attending Doctor
                    </p>
                    <p className="mb-0 text-dark">Dr. Sarah Wilson</p>
                  </div>
                </div>
              </div>

              {/* Ocular Exam Inputs */}
              <div className="bg-light rounded shadow-sm p-3">
                <h6 className="fw-bold text-primary mb-3">Ocular Exam</h6>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    OD (Right Eye):
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter OD findings"
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    OS (Left Eye):
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter OS findings"
                  ></textarea>
                </div>
              </div>
            </div>

            <hr />

            <div className="bg-light rounded shadow-sm p-3 mt-4">
              <h6 className="fw-bold text-primary mb-3">Vision Assessment</h6>
              <div className="table-responsive">
                <table className="table table-borderless align-middle mb-0">
                  <thead className="fw-semibold text-muted">
                    <tr>
                      <th>Test Name</th>
                      <th>OD (Right Eye)</th>
                      <th>OS (Left Eye)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="fw-semibold">Menace Response</td>
                      <td>
                        <input type="text" class="form-control" id="text" aria-describedby="text" placeholder="Enter..." />
                      </td>
                      <td>
                        <input type="text" class="form-control" id="text" aria-describedby="text" placeholder="Enter..." />
                      </td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Pupillary Light Reflex</td>
                      <td>
                        <input type="text" class="form-control" id="text" aria-describedby="text" placeholder="Enter..." />
                      </td>
                      <td>
                        <input type="text" class="form-control" id="text" aria-describedby="text" placeholder="Enter..." />
                      </td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Dazzle Reflex</td>
                      <td>
                        <input type="text" class="form-control" id="text" aria-describedby="text" placeholder="Enter..." />
                      </td>
                      <td>
                        <input type="text" class="form-control" id="text" aria-describedby="text" placeholder="Enter..." />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <hr />

            <div className="bg-light rounded shadow-sm p-3 mt-4">
              <h6 className="fw-bold text-primary mb-3">
                Previous Ocular Exam
              </h6>
              <div className="table-responsive">
                <table className="table table-borderless align-middle mb-0">
                  <thead className="fw-semibold text-muted">
                    <tr>
                      <th>Test Date</th>
                      <th>OD Findings</th>
                      <th>OS Findings</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Oct 15, 2023</td>
                      <td>Mild conjunctival hyperemia, cornea clear</td>
                      <td>Normal, no abnormalities detected</td>
                      <td>
                        <span className="badge rounded-pill bg-success bg-opacity-25 text-success px-3 py-2">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>Sep 5, 2023</td>
                      <td>Mild epiphora, slight conjunctival redness</td>
                      <td>Normal, no abnormalities detected</td>
                      <td>
                        <span className="badge rounded-pill bg-warning bg-opacity-25 text-warning px-3 py-2">
                          Low Normal(OD)
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <hr />

            {/* Ocular Diagnostics Section */}
            <div className="ocular-exam-card border">
              <h6 className="fw-bold text-primary mb-3">Ocular Diagnostics</h6>
              <div className="row">
                <div className="col-md-4">
                  <div className="my-3">
                    <label htmlFor="test-name" className="fw-semibold">
                      Test Name
                    </label>
                    <p className="my-3">Schirmer Tear Test (mm/min)</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="my-3">
                    <label htmlFor="od-value" className="fw-semibold">
                      OD (Right Eye)
                    </label>
                    <input
                      type="text"
                      id="od-value"
                      className="mt-3 input-lab-test-size"
                      placeholder="Right eye value"
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="my-3">
                    <label htmlFor="os-value" className="fw-semibold">
                      OS (Left Eye)
                    </label>
                    <input
                      type="text"
                      id="os-value"
                      className="mt-3 input-lab-test-size"
                      placeholder="Left eye value"
                    />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <div>
                    <p className="my-3">Fluorescein Stain Test</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <select
                    class="form-select p-2"
                    aria-label="Default select example"
                  >
                    <option selected>Select Results</option>
                    <option value="1">Negative</option>
                    <option value="2">Positive</option>
                    <option value="3">Stippled</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <select
                    class="form-select p-2"
                    aria-label="Default select example"
                  >
                    <option selected>Select Results</option>
                    <option value="1">Negative</option>
                    <option value="2">Positive</option>
                    <option value="3">Stippled</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <div>
                    <p className="my-3">Intraocular Pressure (mmHg)</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div>
                    <input
                      type="text"
                      id="od-value"
                      className="mt-3 input-lab-test-size"
                      placeholder="Right eye value"
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div>
                    <input
                      type="text"
                      id="os-value"
                      className="mt-3 input-lab-test-size"
                      placeholder="Left eye value"
                    />
                  </div>
                </div>
              </div>
            </div>

            <hr />
            {/* Previous Test Results Table */}
            <div className="ocular-exam-card border">

              <h6 className="fw-bold text-primary mb-3">
                Previous Test Results
              </h6>
              <div className="table table-responsive">
                <table className="table ocular-exam-table table-hover table-bordered my-4">
                  <thead>
                    <tr>
                      <th>Test Date</th>
                      <th>Test Type</th>
                      <th>Results</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Oct 15, 2023</td>
                      <td>Schirmer Tear Test</td>
                      <td>OD: 15mm/min, OS: 14mm/min</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Oct 25, 2023</td>
                      <td>Fluorescein Stain Test</td>
                      <td>OD: Negative, OS: Negative</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Sep 20, 2023</td>
                      <td>Intraocular Pressure</td>
                      <td>OD: 18mmHg, OS: 19mmHg</td>
                      <td>
                        <span className="badge bg-success">Normal</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LabResults;
