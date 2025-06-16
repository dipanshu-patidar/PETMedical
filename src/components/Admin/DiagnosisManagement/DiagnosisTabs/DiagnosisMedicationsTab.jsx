import React, { useState } from "react";
import DiagnosisMedicationForm from "./DiagnosisMedicationForm";

const DiagnosisMedicationsTab = () => {
  const [addModalOpen, setAddModalOpen] = useState(false);

  const handleCloseModal = () => {
    setAddModalOpen(false);
  };

  const handelOpenModal = () => {
    setAddModalOpen(true);
  };
  return (
    <>
      <div className="container">
        {/* Filters */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Current Medications</h4>
          <div className="d-flex gap-2">
            <select className="form-select" style={{ width: 150 }}>
              <option>All Status</option>
            </select>
            <select className="form-select" style={{ width: 150 }}>
              <option>All Billing</option>
            </select>
            <input
              className="form-control"
              type="search"
              placeholder="Search medications..."
              style={{ width: 200 }}
            />
          </div>
          <div>
            <button className="btn btn-outline-dark me-2">Print Options</button>
            <button
              className="btn fw-semibold"
              style={{ backgroundColor: "#f3ff47" }}
              onClick={handelOpenModal}
            >
              + Add Medication
            </button>
          </div>
        </div>

        <div className="card bg-white p-3 mb-4">
          {/* Active Medications */}
          <h5 className="my-2">Active Medications</h5>
          <div className="row mb-4">
            <div className="col-md-4">
              <div className="card mb-3 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <input
                        type="checkbox"
                        className="form-check-input me-2"
                      />
                      <strong>Latanoprost</strong>
                      <p className="mb-1 small text-muted">
                        1 drop in affected eye(s) at bedtime
                      </p>
                    </div>
                    <div>
                      <span className="badge active-badge ms-2">Active</span>
                    </div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <div>
                      Prescribed: <br /> <strong>Oct 21, 2023</strong>
                    </div>
                    <div>
                      Price: <br /> <strong>$45.00</strong>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between my-3">
                    <span className="badge paid mt-1">Paid</span>
                    <div className="icons" style={{cursor: "pointer"}}>
                      <i className="fa-solid fa-print text-success" />
                      <i className="fa-solid fa-circle-info text-primary mx-2" />
                      <i className="fa-solid fa-ellipsis-vertical text-dark" />
                    </div>
                  </div>
                  <div className="d-flex justify-content-between w-100">
                    <p>Insurance: 80%</p>
                    <a
                      href="#"
                      className="text-primary small text-decoration-none"
                    >
                      View Billing
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* Artificial Tears */}
            <div className="col-md-4">
              <div className="card mb-3 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <input
                        type="checkbox"
                        className="form-check-input me-2"
                      />
                      <strong>Artificial Tears</strong>
                      <p className="mb-1 small text-muted">
                        1-2 drops as needed
                      </p>
                    </div>
                    <div>
                      <span className="badge active-badge ms-2">Active</span>
                    </div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between align-items-center small">
                    <div>
                      <div>
                        Prescribed: <br /> <strong>Oct 21, 2023</strong>
                      </div>
                    </div>
                    <div>
                      <div>
                        Price: <br /> <strong>$15.50</strong>
                      </div>
                    </div>
                  </div>
                  <div className="my-3 d-flex justify-content-between">
                    <span className="badge unpaid mt-1">Unpaid</span>
                    <div className="icons" style={{cursor: "pointer"}}>
                      <i className="fa-solid fa-print text-success" />
                      <i className="fa-solid fa-circle-info text-primary mx-2" />
                      <i className="fa-solid fa-ellipsis-vertical text-dark" />
                    </div>
                  </div>
                  <div className="d-flex justify-content-between w-100">
                    <p>Insurance: 0%</p>
                    <a
                      href="#"
                      className="text-primary small text-decoration-none"
                    >
                      View Billing
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Completed Medications */}
          <h5 className="mb-3">Completed Medications</h5>
          <div className="row mb-4">
            {/* Amoxicillin */}
            <div className="col-md-4">
              <div className="card mb-3 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <input
                        type="checkbox"
                        className="form-check-input me-2"
                      />
                      <strong>Amoxicillin</strong>
                      <p className="mb-1 small text-muted">500mg twice daily</p>
                    </div>
                    <div>
                      <span className="badge completed-badge ms-2">
                        Completed
                      </span>
                    </div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <div>
                      Prescribed: <br /> <strong>Jan 10, 2024</strong>
                    </div>
                    <div>
                      Price: <br /> <strong>$12.75</strong>
                    </div>
                  </div>
                  <div className="my-3 d-flex justify-content-between">
                    <span className="badge paid mt-1">Paid</span>
                    <div className="icons" style={{cursor: "pointer"}}>
                      <i className="fa-solid fa-print text-success" />
                      <i className="fa-solid fa-circle-info text-primary mx-2" />
                      <i className="fa-solid fa-ellipsis-vertical text-dark" />
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center small">
                    <div>Insurance: 100%</div>
                    <div>
                      <a href="#" className="text-primary text-decoration-none">
                        View Billing
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Prednisone */}
            <div className="col-md-4">
              <div className="card mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <input
                        type="checkbox"
                        className="form-check-input me-2"
                      />
                      <strong>Prednisone</strong>
                      <p className="mb-1 small text-muted">
                        10mg daily for 5 days
                      </p>
                    </div>
                    <div>
                      <span className="badge completed-badge ms-2">
                        Completed
                      </span>
                    </div>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <div>
                      Prescribed: <br /> <strong>Dec 15, 2023</strong>
                    </div>
                    <div>
                      Price: <br /> <strong>$8.25</strong>
                    </div>
                  </div>
                  <div className="my-3 d-flex justify-content-between">
                    <span className="badge pending mt-1">Pending</span>
                    <div className="icons" style={{cursor: "pointer"}}>
                      <i className="fa-solid fa-print text-success" />
                      <i className="fa-solid fa-circle-info text-primary mx-2" />
                      <i className="fa-solid fa-ellipsis-vertical text-dark" />
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center small">
                    <div>Insurance: 50%</div>
                    <div>
                      <a href="#" className="text-primary text-decoration-none">
                        View Billing
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="alert alert-primary" role="alert">
          {/* Recent Notes Section */}
          <h5 className="fw-bold mb-3">Recent Notes</h5>
          <p>
            Max is maintaining a healthy weight and showing good energy levels.
            Vaccine boosters scheduled for next month. Continue current
            preventive medications.
          </p>
          <small className="text-muted">
            Dr. Sarah Wilson &nbsp; • &nbsp; Oct 21, 2023
          </small>
        </div>
      </div>

      {/* Add New medication Modal */}
      {addModalOpen && (
        <>
          <div className="modal fade show d-block" role="dialog">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h4>Add Medication</h4>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={handleCloseModal}
                  />
                </div>
                <div className="modal-body">
                  <DiagnosisMedicationForm />
                </div>
              </div>
            </div>
          </div>
          <div
            className="modal-backdrop fade show"
            onClick={handleCloseModal}
          ></div>
        </>
      )}
    </>
  );
};

export default DiagnosisMedicationsTab;
