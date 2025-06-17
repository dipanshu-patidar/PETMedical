import React, { useState } from 'react';
import AppointmentCalendar from './AppointmentCalendar';

const Appointment = () => {
  const [appointments, setAppointments] = useState([]);

  // Function to handle saving appointment data from the calendar modal
  const handleAppointmentSave = (appointmentData) => {
    setAppointments([...appointments, appointmentData]);
    // You could also send this data to your backend API here
  };

  return (
    <>
      <div className='container'>

        <div className="appointment-header d-flex justify-content-between mb-3 mt-3">
          <h4>Book Appointment</h4>
          <div className='me-3 d-flex align-items-center'>
            <img src="https://i.ibb.co/nqgpZFJc/download.jpg" alt="Patient" width="40px" style={{ borderRadius: "50%" }} />
            <div className='ms-2'>Patient ID: #12345</div>
          </div>
        </div>

        <div className='row'>
          {/* Left Column - Filters */}
          <div className='col-md-3'>
            <div style={styles.contentPanel}>
              <h5 style={styles.sectionTitle}>Schedule Filters</h5>

              <div style={styles.filterCheckbox}>
                <input
                  type="checkbox"
                  id="recheckFilter"
                  style={styles.checkboxRecheck}
                />
                <label htmlFor="recheckFilter" style={styles.checkboxLabel}>Recheck</label>
              </div>

              <div style={styles.filterCheckbox}>
                <input
                  type="checkbox"
                  id="newPatientFilter"
                  style={styles.checkboxNew}
                />
                <label htmlFor="newPatientFilter" style={styles.checkboxLabel}>New Patient</label>
              </div>

              <div style={styles.filterCheckbox}>
                <input
                  type="checkbox"
                  id="nurseVisitFilter"
                  style={styles.checkboxNurse}
                />
                <label htmlFor="nurseVisitFilter" style={styles.checkboxLabel}>Nurse Visit</label>
              </div>

              <div style={styles.filterCheckbox}>
                <input
                  type="checkbox"
                  id="emergencySlotFilter"
                  style={styles.checkboxEmergency}
                />
                <label htmlFor="emergencySlotFilter" style={styles.checkboxLabel}>Emergency Slot</label>
              </div>
            </div>

            <div className='bg-white p-3 rounded-3 shadow-sm'>
              <div className='d-flex justify-content-between align-items-center'>
                <h5 className='fw-semibold'>Slots</h5>
                <button class="btn fw-semibold shadow-sm" data-bs-toggle="modal" data-bs-target="#exampleModal" style={{ backgroundColor: "rgb(243, 255, 71)" }}>+</button>
              </div>

              <>
                {/* Modal */}
                <div
                  className="modal fade"
                  id="exampleModal"
                  tabIndex={-1}
                  aria-labelledby="exampleModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                          Add Slot
                        </h5>
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        />
                      </div>
                      <div className="modal-body">
                        <div>
                          <h6>Duration</h6>
                          <select class="form-select" aria-label="Default select example">
                            <option selected>Select Duration</option>
                            <option value="1">15 min</option>
                            <option value="2">30 min</option>
                            <option value="3">45 min</option>
                            <option value="4">60 min</option>
                          </select>
                        </div>
                        <div className='mt-4'>
                          <h6>Status</h6>
                          <select class="form-select" aria-label="Default select example">
                            <option selected>Select Status</option>
                            <option value="1">Open</option>
                            <option value="2">Close</option>
                          </select>
                        </div>
                      </div>
                      <div className="modal-footer">
                        <button
                          type="button"
                          className="btn btn-dark"
                          data-bs-dismiss="modal"
                        >
                          Close
                        </button>
                        <button type="button" className="btn btn-primary text-dark" style={{ backgroundColor: "rgb(243, 255, 71)" }}>
                          Add Slot
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>


              <div className="row mt-4">
                <div className="col-md-4">
                  <h6>Duration</h6>
                  <div className="row">
                    <div className="col-md-12">
                      <span>15 min</span>
                    </div>
                    <div className="col-md-12">
                      <span>30 min</span>
                    </div>
                    <div className="col-md-12">
                      <span>45 min</span>
                    </div>
                    <div className="col-md-12">
                      <span>60 min</span>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <h6>Open/Close</h6>
                  <div className="row">
                    <div className="col-md-12">
                      <span className='text-success'>Open</span>
                    </div>
                    <div className="col-md-12">
                      <span className='text-danger'>Close</span>
                    </div>
                    <div className="col-md-12">
                      <span className='text-success'>Open</span>
                    </div>
                    <div className="col-md-12">
                      <span className='text-danger'>Close</span>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 text-end">
                  <h6>Action</h6>
                  <div className="row">
                    <div className="col-md-12">
                      <span><i class="fa-solid fa-pen-to-square me-2"></i> <i class="fa-solid fa-trash"></i></span>
                    </div>
                    <div className="col-md-12">
                      <span><i class="fa-solid fa-pen-to-square me-2"></i> <i class="fa-solid fa-trash"></i></span>
                    </div>
                    <div className="col-md-12">
                      <span><i class="fa-solid fa-pen-to-square me-2"></i> <i class="fa-solid fa-trash"></i></span>
                    </div>
                    <div className="col-md-12">
                      <span><i class="fa-solid fa-pen-to-square me-2"></i> <i class="fa-solid fa-trash"></i></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column - Schedule */}
          <div className='col-md-6'>
            <div style={styles.contentPanel}>
              <AppointmentCalendar onAppointmentSave={handleAppointmentSave} />
            </div>
          </div>

          {/* Right Column - Appointment Details */}
          <div className='col-md-3'>
            <div style={styles.contentPanel}>
              <h5 style={styles.sectionTitle}>Recent Appointments</h5>

              {appointments.length > 0 ? (
                <div>
                  {appointments.map((appointment, index) => (
                    <div key={index} style={styles.appointmentSummary}>
                      <div style={styles.appointmentName}>{appointment.title}</div>
                      <div style={styles.appointmentDetails}>
                        {new Date(appointment.start).toLocaleDateString()} at {new Date(appointment.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div style={styles.appointmentDoctor}>{appointment.extendedProps.doctor}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No appointments scheduled yet. Click on the calendar to create one.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Appointment;

const styles = {
  contentPanel: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '15px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginBottom: '15px',
  },
  sectionTitle: {
    fontWeight: 600,
    marginBottom: '15px',
  },
  filterCheckbox: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
  },
  checkboxLabel: {
    marginLeft: '10px',
    marginBottom: 0,
  },
  checkboxRecheck: {
    accentColor: '#333',
  },
  checkboxNew: {
    accentColor: '#4CAF50',
  },
  checkboxNurse: {
    accentColor: '#2196F3',
  },
  checkboxEmergency: {
    accentColor: '#F44336',
  },
  appointmentSummary: {
    padding: '10px',
    marginBottom: '10px',
    borderBottom: '1px solid #eee',
  },
  appointmentName: {
    fontWeight: 500,
    marginBottom: '3px',
  },
  appointmentDetails: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '3px',
  },
  appointmentDoctor: {
    color: '#666',
    fontSize: '14px',
  },
};