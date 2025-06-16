import React from 'react'

const Objective = () => {
  return (
    <div className="container my-4">
      <h5 className="fw-semibold mb-4">Objective</h5>

      <div className="row g-3">
        {/* Ocular Exam Findings */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Ocular Exam Findings</label>
          <div className="d-flex justify-content-between align-items-center border rounded p-2 bg-light text-muted small">
            <span>
              No abnormalities detected. Pupils equal and responsive to light.
            </span>
            <a
              href="#"
              className="text-primary text-decoration-none fw-semibold"
            >
              <i className="fa-solid fa-link me-1"></i>Link to Records
            </a>
          </div>
        </div>

        {/* Mucous Membranes */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Mucous Membranes</label>
          <div className="d-flex gap-3">
            <div className="form-check">
              <input className="form-check-input" type="radio" name="mucous" />
              <label className="form-check-label">Pink</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="mucous" />
              <label className="form-check-label">Pale</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="mucous" />
              <label className="form-check-label">Hyperemic</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="mucous" />
              <label className="form-check-label">Icteric</label>
            </div>
          </div>
        </div>

        {/* CRT */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">CRT</label>
          <div className="d-flex gap-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="crt"
                defaultChecked
              />
              <label className="form-check-label">&lt; 2 seconds</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="crt" />
              <label className="form-check-label">&gt; 2 seconds</label>
            </div>
          </div>
        </div>

        {/* Thoracic Auscultation */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Thoracic Auscultation
          </label>
          <div className="d-flex gap-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="auscultation"
              />
              <label className="form-check-label">Normal</label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="auscultation"
              />
              <label className="form-check-label">Murmur</label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="auscultation"
              />
              <label className="form-check-label">Crackles</label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="auscultation"
              />
              <label className="form-check-label">Wheezes</label>
            </div>
          </div>
        </div>

        {/* Peripheral Pulses */}
        <div className="col-md-12">
          <label className="form-label fw-semibold">Peripheral Pulses</label>
          <div className="d-flex gap-3">
            <div className="form-check">
              <input className="form-check-input" type="radio" name="pulses" />
              <label className="form-check-label">Normal</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="pulses" />
              <label className="form-check-label">Weak</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="pulses" />
              <label className="form-check-label">Bounding</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="pulses" />
              <label className="form-check-label">Irregular</label>
            </div>
          </div>
        </div>

        {/* Textarea */}
        <div className="col-md-12">
          <textarea
            className="form-control mt-4"
            rows={3}
            placeholder="Document any additional physical examination finding"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="col-md-12 mt-4 d-flex justify-content-end gap-2 border-top pt-3">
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

export default Objective
