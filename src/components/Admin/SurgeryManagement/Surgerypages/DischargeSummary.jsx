import { useState } from "react";

const DischargeSummary = () => {
  const [gender, setGender] = useState("Male"); // ✅ this defines gender
  return (
    <div className="container my-5">
      <h5 className="fw-semibold mb-4">Discharge Summary</h5>

      {/* Pet Info */}

      <div className="card p-4 mb-4">
        <h6 className="fw-bold mb-3">Pet Information</h6>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label text-muted">Pet Name</label>
            <input className="form-control" value="Max" readOnly />
          </div>
          <div className="col-md-4">
            <label className="form-label text-muted">Species/Breed</label>
            <input className="form-control" value="Golden Retriever" readOnly />
          </div>
          <div className="col-md-4">
            <label className="form-label text-muted">Age</label>
            <input className="form-control" value="3 years" readOnly />
          </div>

          {/* Editable Gender Dropdown */}
          <div className="col-md-4">
            <label className="form-label text-muted">Gender</label>
            <select
              className="form-select"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label text-muted">Owner</label>
            <input className="form-control" value="John Smith" readOnly />
          </div>
          <div className="col-md-4">
            <label className="form-label text-muted">Patient ID</label>
            <input className="form-control" value="#PAW2024156" readOnly />
          </div>
        </div>
      </div>

      {/* Treatment Summary */}
      <div className="card p-4 mb-4">
        <h6 className="fw-bold mb-3">Treatment Summary</h6>
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label text-muted">Admission Date</label>
            <input className="form-control" value="June 12, 2024" readOnly />
          </div>
          <div className="col-md-6">
            <label className="form-label text-muted">Discharge Date</label>
            <input className="form-control" value="June 15, 2024" readOnly />
          </div>
          <div className="col-12">
            <label className="form-label text-muted">Primary Diagnosis</label>
            <input
              className="form-control"
              value="Acute Gastroenteritis with mild dehydration"
              readOnly
            />
          </div>
        </div>
        <div>
          <label className="form-label text-muted mb-1">
            Treatment Provided
          </label>
          <ul className="list-unstyled mb-0">
            {[
              "IV Fluid Therapy",
              "Antibiotic Treatment",
              "Gastrointestinal Support Medication",
              "Dietary Management",
            ].map((treatment, idx) => (
              <li className="d-flex align-items-center mb-2" key={idx}>
                <i className="fa-solid fa-circle me-2 text-dark fs-6"></i>
                {treatment}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Medication Details */}
      <div className="card p-4 mb-4">
        <h6 className="fw-bold mb-3">Medication Details</h6>
        <div className="table-responsive">
          <table className="table table-bordered mb-0">
            <thead className="table-light">
              <tr>
                <th>Medication</th>
                <th>Dosage</th>
                <th>Frequency</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Metronidazole</td>
                <td>250mg</td>
                <td>Twice daily</td>
                <td>5 days</td>
              </tr>
              <tr>
                <td>Probiotics</td>
                <td>1 sachet</td>
                <td>Once daily</td>
                <td>7 days</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Care Instructions */}
      <div className="card p-4 mb-4">
        <h6 className="fw-bold mb-3">Care Instructions</h6>
        <ul className="list-group list-group-flush">
          {[
            "Feed small, frequent meals of prescribed gastrointestinal diet",
            "Ensure fresh water is always available",
            "Limit exercise for the next 48 hours",
            "Monitor for signs of vomiting or diarrhea",
          ].map((instruction, idx) => (
            <li
              className="list-group-item px-0 d-flex align-items-start"
              key={idx}
            >
              <i className="fa-solid fa-circle-check me-2 mt-1 text-dark"></i>
              {instruction}
            </li>
          ))}
        </ul>
      </div>

      {/* Follow-up Details */}
      <div className="card p-4 mb-4">
        <h6 className="fw-bold mb-3">Follow-up Details</h6>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label text-muted">Next Appointment</label>
            <input
              className="form-control"
              value="June 22, 2024 at 10:00 AM"
              readOnly
            />
          </div>
          <div className="col-md-6">
            <label className="form-label text-muted">Emergency Contact</label>
            <input
              className="form-control"
              value="+1 (555) 123-4567"
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Veterinarian Info */}
      <div className="card p-4 mb-4 d-flex justify-content-between align-items-center flex-md-row flex-column">
        <div className="mb-3 mb-md-0">
          <h6 className="fw-bold mb-2">Veterinarian Information</h6>
          <div>
            <label className="form-label text-muted">
              Treating Veterinarian
            </label>
            <input
              className="form-control mb-2"
              value="Dr. Sarah Johnson"
              readOnly
            />
            <input
              className="form-control"
              value="License No: VET2024-8756"
              readOnly
            />
          </div>
        </div>
        <div className="text-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Signature_Paul_Signature.svg/2560px-Signature_Paul_Signature.svg.png"
            alt="Digital Signature"
            style={{ width: "120px" }}
          />
          <p className="small text-muted mt-1 mb-0">
            Digital Signature & Stamp
          </p>
        </div>
      </div>

      {/* Print Button */}
      <div className="text-end">
        <button className="btn btn-warning px-4">Print</button>
      </div>
    </div>
  );
}

export default DischargeSummary
