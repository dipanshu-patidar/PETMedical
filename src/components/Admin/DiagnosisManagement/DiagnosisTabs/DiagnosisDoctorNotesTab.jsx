import React, { useState, useRef } from "react";
import {Link} from "react-router-dom";

const DiagnosisDoctorNotesTab = () => {
  const [files, setFiles] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const newFiles = Array.from(event.target.files);
    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      const newFiles = Array.from(event.dataTransfer.files);
      setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const removeFile = (index) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="container">
        <div className="ocular-exam-container card p-3 my-4">
          <div className="row g-4">
            <div className="col-lg-8">
              {/* Patient Info */}
              <div className="row mb-3">
                <div className="col-md-3 mb-4">
                  <strong>Patient Name</strong>
                  <br />
                  Max
                </div>
                <div className="col-md-3 mb-4">
                  <strong>Owner Name</strong>
                  <br />
                  John Smith
                </div>
                <div className="col-md-3 mb-4">
                  <strong>Patient ID</strong>
                  <br />
                  #PET599511
                </div>
                <div className="col-md-3 mb-4">
                  <strong>Age/Gender</strong>
                  <br />
                  5/Male
                </div>
                <div className="col-md-3 mb-2">
                  <strong>Pet Species</strong>
                  <br />
                  Dog
                </div>
                <div className="col-md-3 mb-2">
                  <strong>Pet Breed</strong>
                  <br />
                  Golden Retriever
                </div>
              </div>
              {/* Clinical Notes */}
              <div className="mb-3">
                <label className="form-label fw-bold">Clinical Notes</label>
                <textarea
                  className="form-control"
                  rows={5}
                  placeholder="Enter your clinical notes here..."
                  defaultValue={""}
                />
              </div>
              {/* Diagnosis */}
              <div className="row g-3 mb-3">
                <div className="col-md-12">
                  <label className="form-label fw-bold">
                    Diagnosis
                  </label>
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter diagnosis"
                  />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="ICD-10 Code"
                  />
                </div>
              </div>

              {/* Diagnosis Information */}
              <label className="form-label fw-bold mt-3">
                Diagnosis Information
              </label>
              <div class="alert alert-primary" role="alert">
                <h6>Reference Information</h6>
                <p>
                  <span className="fw-semibold">Common Symptoms:</span> Based on
                  the entered diagnosis, common symptoms include...
                </p>
                <p>
                  <span className="fw-semibold">Treatment Protocols:</span>{" "}
                  Recommended treatments typically include...
                </p>
                <p>
                  <span className="fw-semibold">Treatment Protocols:</span>{" "}
                  Consider checking for these related conditions...
                </p>
              </div>

              {/* Prescription */}
              <label className="form-label fw-bold mt-3">Prescription</label>
              <div className="row g-2 mb-2">
                <div className="col-md-3">
                  <select className="form-select">
                    <option>Select Medication from</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Dosage"
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Frequency"
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Duration"
                  />
                </div>
                <div className="col-md-3">
                  <button className="btn btn-outline-dark w-100">
                    + Add Medication
                  </button>
                </div>
              </div>

              {/* Prescription */}
              <label className="form-label fw-bold mt-3">
                Recheck Recommendations
              </label>
              <div className="row g-2 mb-2">
                <div className="col-md-6">
                  <select className="form-select p-2">
                    <option>Select Recheck Period</option>
                    <option>7-10 days</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <div class="form-floating">
                    <textarea
                      class="form-control"
                      placeholder="Leave a comment here"
                      id="floatingTextarea"
                    ></textarea>
                    <label for="floatingTextarea">Additional recheck instructions...</label>
                  </div>
                </div>
              </div>
              {/* Attachments - Improved version */}
              <div className="mb-4">
                <label className="form-label fw-bold mt-3">Attachments</label>
                <div
                  className="notes-upload-box p-3 border rounded text-center"
                  style={{
                    cursor: "pointer",
                    backgroundColor: "#f8f9fa",
                    minHeight: "120px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  onClick={handleClick}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                >
                  <i className="fa-solid fa-cloud-arrow-up fs-2 mb-2" />
                  <p className="mb-0">
                    Drag and drop files here or click to upload
                  </p>
                  <input
                    type="file"
                    className="d-none"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    multiple
                  />
                </div>

                {/* Display uploaded files */}
                {files.length > 0 && (
                  <div className="mt-3">
                    <h6>Uploaded Files:</h6>
                    <ul className="list-group">
                      {files.map((file, index) => (
                        <li
                          key={index}
                          className="list-group-item d-flex justify-content-between align-items-center"
                        >
                          <div>
                            <i className="fa-solid fa-file me-2"></i>
                            {file.name} ({(file.size / 1024).toFixed(2)} KB)
                          </div>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeFile(index)}
                          >
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              {/* Buttons */}
              <div className="d-flex gap-2">
                <button className="btn btn-outline-dark">
                  <i className="fa-solid fa-print me-1" />
                  Print
                </button>
                <button className="btn btn-outline-dark">
                  <i className="fa-solid fa-share-nodes me-1" />
                  Share
                </button>
                <button className="btn" style={{ backgroundColor: "#faff00" }}>
                  <i className="fa-solid fa-floppy-disk me-1" /> Save &amp;
                  Submit to Invoice
                </button>
              </div>
            </div>
            {/* Right Side Panel */}
            <div className="col-lg-4">
              <div className="card p-3 mb-4">
                <h6 className="fw-bold mb-3">Diagnostics</h6>
                <p className="mb-2">
                  <span className="info-title">Weight:</span>
                  <br /> <strong> 15.2 kg</strong>
                </p>
                <p className="mb-2">
                  <span className="info-title">STT (Schirmer tear test):</span>
                  <br />
                  <strong> 15 mm/min</strong>
                </p>
                <p className="mb-2">
                  <span className="info-title">Stain (Fluorescein):</span>
                  <br /> <strong>Negative</strong>
                </p>
                <p className="mb-2">
                  <span className="info-title">Tonometry (IOP):</span>
                  <br /> <strong> 18 mmHg</strong>
                </p>
              </div>
              <div className="card p-3">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Previous Notes</h6>
                  </div>
                  <div className="col-md-6 text-end">
                    <Link to="/doctornoteshistory"><button class="btn fw-semibold" style={{ backgroundColor: "rgb(243, 255, 71)" }}>View More</button></Link>
                  </div>
                </div>
                <p className="mb-1">
                  <strong>Jan 10, 2024</strong>
                  <br />
                  Follow-up consultation for hypertension
                </p>
                <p className="mb-1">
                  <strong>Dec 28, 2023</strong>
                  <br />
                  Annual physical examination
                </p>
                <p className="mb-1">
                  <strong>Dec 15, 2023</strong>
                  <br />
                  Acute bronchitis treatment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DiagnosisDoctorNotesTab;
