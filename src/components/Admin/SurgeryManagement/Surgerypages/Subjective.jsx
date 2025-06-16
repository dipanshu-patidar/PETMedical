import React from 'react'

const Subjective = () => {
  return (
    <div className="container my-4">
      <div className="card p-4 shadow-sm border-0">
        <div className="row mb-3">
          <div className="col-md-3">
            <small className="text-muted">Pet Name</small>
            <p className="mb-2 fw-semibold">Max</p>

            <small className="text-muted">Color</small>
            <p className="mb-2 fw-semibold">Yellow</p>

            <small className="text-muted">Vaccine Status</small>
            <p className="mb-2 fw-semibold text-success">
              Up to date <i className="fa-solid fa-check-circle ms-1"></i>
            </p>
          </div>

          <div className="col-md-3">
            <small className="text-muted">Species / Breed</small>
            <p className="mb-2 fw-semibold">Canine /Labrador Retriever</p>

            <small className="text-muted">Owner</small>
            <p className="mb-2 fw-semibold">Sarah Johnson</p>

            <small className="text-muted">Patient ID</small>
            <p className="mb-2 fw-semibold">PAT-20250419-001</p>
          </div>

          <div className="col-md-3">
            <small className="text-muted">Age / Gender</small>
            <p className="mb-2 fw-semibold">8 years / Male (Neutered)</p>

            <small className="text-muted">Microchip ID</small>
            <p className="mb-2 fw-semibold">985112345678901</p>
          </div>

          <div className="col-md-3">
            <small className="text-muted">Weight</small>
            <p className="mb-2 fw-semibold">32 kg</p>

            <small className="text-muted">Last Visit</small>
            <p className="mb-2 fw-semibold">2025-03-15</p>
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Reason for Visit</label>
          <div className="border rounded p-2 text-muted small">
            Max presented for scheduled dental cleaning and extraction of loose
            teeth. Owner reports halitosis and decreased appetite for the past
            two weeks. Pet has been eating less dry food but maintains interest
            in wet food. No vomiting or other GI issues noted.
          </div>
        </div>

        <div className="d-flex justify-content-end">
          <button
            className="btn fw-semibold text-dark"
            style={{ backgroundColor: "#fef102" }}
          >
            Next <i className="fa-solid fa-arrow-right ms-1"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Subjective
