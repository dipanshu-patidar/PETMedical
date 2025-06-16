import React from 'react'

const Assessment = () => {
  return (
    <div className="container my-4">
      <div className="card p-4 shadow-sm border-0">
        <h6 className="fw-bold mb-3">Assessment & Diagnosis</h6>

        {/* Primary Diagnosis */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Diagnosis</label>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search and select diagnosis..."
            />
            <span className="input-group-text bg-white">
              <i className="fa-solid fa-magnifying-glass text-muted"></i>
            </span>
          </div>
        </div>

        {/* Assessment Notes */}
        <div className="mb-4">
          <label className="form-label fw-semibold">Assessment Notes</label>
          <textarea
            className="form-control"
            rows={4}
            placeholder="Enter detailed assessment and reasoning for diagnosis..."
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-end gap-2 border-top pt-3">
          <button
            className="btn fw-semibold text-dark"
            style={{ backgroundColor: "#fef102" }}
          >
            <i className="fa-solid fa-arrow-left me-1"></i> Previous
          </button>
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

export default Assessment
