import React from 'react'
import Subjective from './Surgerypages/Subjective';
import Objective from './Surgerypages/Objective';
import Assessment from './Surgerypages/Assessment';
import Plan from './Surgerypages/Plan';
import SurgeryReport from './Surgerypages/SurgeryReport';
import DischargeSummary from './Surgerypages/DischargeSummary';

const SurgeryManagement = () => {
  return (
    <>
      <div>
        <div className="container p-3">
          {/* Navigation */}
          <h4>Surgery Management</h4>
          <div className="row  my-4">
            <div className="col-md-8 d-flex align-items-center">
              <img
                src="https://i.ibb.co/99bhfMhJ/pexels-photo-356040.webp"
                alt="Max"
                className="pet-avatar1 border"
              />
              <div className="info ms-3">
                <h5 className="mb-1">Max</h5>
                <p className="text-muted mb-2">
                  ID: P-2024-001 • Male • Dog • 5 years • Last Visit: Jan 15,
                  2024
                </p>
              </div>
            </div>
            <div className="col-md-2 d-flex align-items-end justify-content-end">
              <button type="button" className="btn btn-outline-dark">
                <i className="fa-solid fa-phone-flip me-1" />{" "}
                <span className="fw-semibold">Contact</span>
              </button>
            </div>
            <div className="col-md-2 d-flex align-items-end">
              <button
                className="btn fw-semibold"
                style={{ backgroundColor: "#f3ff47" }}
              >
                + New Visit
              </button>
            </div>
          </div>
          <div className="pet-details-nav mb-4">
            <div className="d-flex flex-wrap">
              <ul className="nav nav-pills">
                <li className="nav-item">
                  <a
                    className="nav-link text-secondary active"
                    id="diagnosis-tab"
                    data-bs-toggle="pill"
                    href="#subjective"
                  >
                    Subjective
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-secondary"
                    id="historic-tab"
                    data-bs-toggle="pill"
                    href="#objective"
                  >
                 Objective
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-secondary"
                    id="medications-tab"
                    data-bs-toggle="pill"
                    href="#assessment"
                  >
                   Assessment
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-secondary"
                    id="notes-tab"
                    data-bs-toggle="pill"
                    href="#plan"
                  >
                  Plan
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-secondary"
                    id="information-tab"
                    data-bs-toggle="pill"
                    href="#surgeryreport"
                  >
                   Surgery Report
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-secondary"
                    id="recommendations-tab"
                    data-bs-toggle="pill"
                    href="#dischargesummary"
                  >
                   Discharge Summary
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="tab-content">
            {/* Diagnosis Tab Content */}
            <div className="tab-pane fade show active" id="subjective">
              <Subjective />
            </div>

            {/* Historic Tab Content */}
            <div className="tab-pane fade" id="objective">
              <Objective/>
            </div>

            {/* Medications Tab Content */}
            <div className="tab-pane fade" id="assessment">
            <Assessment/>
            </div>

            {/* Doctor Notes Tab Content */}
            <div className="tab-pane fade" id="plan">
             <Plan/>
            </div>

            {/* Client Information Tab Content */}
            <div className="tab-pane fade" id="surgeryreport">
            <SurgeryReport/>
            </div>

            {/* Referrals Tab Content */}
            <div className="tab-pane fade" id="dischargesummary">
             <DischargeSummary/>
            </div>
            {/* Referrals Tab Content end */}
          </div>
        </div>
      </div>
    </>
  );
}

export default SurgeryManagement