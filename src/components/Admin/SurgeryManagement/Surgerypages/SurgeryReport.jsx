import React from 'react'

const SurgeryReport = () => {
  return (
    <div className="container my-4">
      <h6 className="fw-semibold mb-3">Surgery Report</h6>

      {/* Surgery Report Text Area */}
      <div
        className="border rounded bg-light p-3 text-muted small mb-4"
        style={{ whiteSpace: "pre-line" }}
      >
        Max was premedicated with Acepromazine (0.05mg/kg) and Butorphanol
        (0.4mg/kg). Induction was performed with Propofol (4mg/kg). Maintenance
        anesthesia was achieved with Isoflurane (1.5-2%). Full mouth radiographs
        were taken prior to cleaning. Dental cleaning was performed with
        ultrasonic scaler. Teeth 208, 209, and 309 were extracted due to stage 3
        periodontal disease with significant bone loss visible on radiographs.
        All extraction sites were closed with 4-0 absorbable sutures. Recovery
        was uneventful with stable vital signs throughout the procedure. Post-op
        pain was managed with Buprenorphine (0.02mg/kg).
      </div>

      {/* Buttons */}
      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-outline-secondary fw-semibold">
          Save as Draft
        </button>
        <button
          className="btn fw-semibold text-dark"
          style={{ backgroundColor: "#fef102" }}
        >
          Complete Surgery Record
        </button>
      </div>
    </div>
  );
}

export default SurgeryReport
