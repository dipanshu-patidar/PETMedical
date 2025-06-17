import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CounterContext } from '../../../context/CounterContext'

const Dashboard = () => {
  const navigate = useNavigate();
  const { showModal, setShowModal } = useContext(CounterContext);
  const [clockStarted, setClockStarted] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: "Max",
      type: "Dog",
      breed: "Golden Retriever",
      imageUrl: "https://placedog.net/40/40",
      owner: "John Smith",
      phone: "+1 (555) 123-4567",
      email: "john.smith@email.com",
      lastVisit: "March 15, 2024",
      status: "active",
      age: "7 year",
      weight: "10 Kg",
      gender: "Male",
      dob: "18/10/2019",
      appointmentId: "#558896",
      reproductionStatus: "neuter",
    },
    {
      id: 2,
      name: "Luna",
      type: "Cat",
      breed: "Siamese",
      imageUrl: "https://i.ibb.co/vryZvdv/download.jpg",
      owner: "Emma Johnson",
      phone: "+1 (555) 234-5678",
      email: "emily.j@email.com",
      lastVisit: "March 18, 2024",
      status: "deceased",
      age: "5 year",
      weight: "15 Kg",
      gender: "Female",
      dob: "18/10/2020",
      appointmentId: "#558896",
      reproductionStatus: "neuter",
    },
    {
      id: 3,
      name: "Rocky",
      type: "Dog",
      breed: "German Shepherd",
      imageUrl: "https://placedog.net/41/41",
      owner: "Michael Brown",
      phone: "+1 (555) 345-6789",
      email: "michael.b@email.com",
      lastVisit: "March 20, 2024",
      status: "pending",
      age: "4 year",
      weight: "10 Kg",
      gender: "Male",
      dob: "18/10/2022",
      appointmentId: "#55696",
      reproductionStatus: "neuter",
    },
    {
      id: 4,
      name: "Bella",
      type: "Cat",
      breed: "Persian",
      imageUrl: "https://i.ibb.co/WpRcm72C/images.jpg",
      owner: "Sarah Wilson",
      phone: "+1 (555) 456-7890",
      email: "sarah.w@email.com",
      lastVisit: "March 22, 2024",
      status: "inactive",
      age: "2 year",
      weight: "5 Kg",
      gender: "Female",
      dob: "18/10/2024",
      appointmentId: "#5588",
      reproductionStatus: "neuter",
    },
  ]);

  // Show modal when component mounts
  // useEffect(() => {
  //   setShowModal(true);
  // }, []);

  const handleView = (patient) => {
    // Navigate to patient details page with patient ID
    navigate(`/patient/${patient.id}`, { state: { patient } });
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const Stopwatch = ({ start }) => {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
      if (!start) return;

      const interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);

      return () => clearInterval(interval);
    }, [start]);

    const formatTime = (totalSeconds) => {
      const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      const secs = String(totalSeconds % 60).padStart(2, '0');
      return `${hrs}:${mins}:${secs}`;
    };

    if (!start) return null;

    return (
      <div className="text-center fs-3 text-dark">
        <i className="bi bi-clock me-2"></i>
        {formatTime(seconds)}
      </div>
    );
  };

  // const handleClockIn = () => {


  //   if(setClockStarted(true)){
  //     setShowModal(false)
  //   }

  //   // Optionally close the modal if you want:
  //   // setShowModal(false);
  // };

  const handleClockIn = () => {
    setClockStarted(true);   // Start timer
    setTimeout(() => {
      setShowModal(false);   // Hide modal slightly after (e.g. 100ms)
    }, 3000); // small delay (optional but safe)
  };

  const handleAlert = () => {
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 1000); // Auto-hide after 3s
  };


  return (
    <>
      {/* Modal Overlay */}

      {showModal && (
        <div
          className="modal fade show d-block"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            zIndex: 1050
          }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h4 className="modal-title m-0">
                  <i className="bi bi-heart-pulse me-2"></i>
                  Welcome
                </h4>
              </div>
              <div className="modal-body">
                <Stopwatch start={clockStarted} />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary px-4"
                  onClick={handleClockIn}
                >
                  <i className="bi bi-play-circle me-2"></i>
                  Clock-In
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Main Dashboard Content - Blurred when modal is open */}
      <div className={`container py-4 ${showModal ? 'user-select-none' : ''}`} style={{
        filter: showModal ? 'blur(3px)' : 'none',
        pointerEvents: showModal ? 'none' : 'auto',
        transition: 'filter 0.3s ease'
      }}>
        {showAlert && (
          <div class="alert alert-danger d-flex align-items-center" role="alert">
            <svg class="bi flex-shrink-0 me-2" width="24" height="24" role="img" aria-label="Danger:"><use xlink:href="#exclamation-triangle-fill" /></svg>
            <div>
              You are clocked-out
            </div>
          </div>
        )}
        {/* Header */}
        <div className="d-flex justify-content-between">
          <h3 className="mb-4">Dashboard</h3>
          <button
            type="button"
            className="btn btn-primary"
            style={{ height: 'fit-content' }}
            onClick={handleAlert}
          >
            <i className="bi bi-play-circle me-2"></i>
            Clock-Out
          </button>
        </div>
        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card h-100 dashboard-stats-card">
              <div className="card-body border">
                <div className="d-flex align-items-center">
                  <div className="dashboard-stats-icon bg-warning-subtle">
                    <i className="bi bi-calendar-check" />
                  </div>
                  <div className="ms-3">
                    <h6 className="mb-1">Total Appointments</h6>
                    <h3 className="mb-0">248</h3>
                    <small className="text-success">+12% from last month</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card h-100 dashboard-stats-card">
              <div className="card-body border">
                <div className="d-flex align-items-center">
                  <div className="dashboard-stats-icon bg-success-subtle">
                    <i className="bi bi-check-circle" />
                  </div>
                  <div className="ms-3">
                    <h6 className="mb-1">Completed</h6>
                    <h3 className="mb-0">186</h3>
                    <small className="text-success">+8% from last month</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card h-100 dashboard-stats-card">
              <div className="card-body border">
                <div className="d-flex align-items-center">
                  <div className="dashboard-stats-icon bg-warning-subtle">
                    <i className="bi bi-clock" />
                  </div>
                  <div className="ms-3">
                    <h6 className="mb-1">Upcoming</h6>
                    <h3 className="mb-0">42</h3>
                    <small className="text-warning">Next 7 days</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card h-100 dashboard-stats-card">
              <div className="card-body border">
                <div className="d-flex align-items-center">
                  <div className="dashboard-stats-icon bg-danger-subtle">
                    <i className="bi bi-x-circle" />
                  </div>
                  <div className="ms-3">
                    <h6 className="mb-1">Cancelled</h6>
                    <h3 className="mb-0">20</h3>
                    <small className="text-danger">-5% from last month</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="row g-4">
          {/* Schedule Section */}
          <div className="col-12 col-lg-8">
            <div className="card">
              <div className="card-body">
                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4">
                  <h5 className="card-title mb-3 mb-sm-0">Today's Schedule</h5>
                  <Link to="/appointment">
                    <button
                      className="btn btn-sm fw-bold"
                      style={{ backgroundColor: "#f3ff47" }}>
                      + New Appointment
                    </button>
                  </Link>
                </div>
                {/* Appointments List */}
                <div className="table-responsive">
                  <table className="table table-hover" style={{ cursor: "pointer" }}>
                    <thead>
                      <tr>
                        <th scope="col">Time</th>
                        <th scope="col">Patient</th>
                        <th scope="col">Appointment Type</th>
                        <th scope="col">Status</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr onClick={() => handleView(patients[0])}>
                        <td>09:00 AM</td>
                        <td>John Smith</td>
                        <td>General Checkup</td>
                        <td>
                          <span className="badge bg-success">Confirmed</span>
                        </td>
                        <td><span className="badge bg-primary">Check-In</span></td>
                      </tr>
                      <tr onClick={() => handleView(patients[1])}>
                        <td>10:30 AM</td>
                        <td>Emma Johnson</td>
                        <td>Dental Cleaning</td>
                        <td>
                          <span className="badge bg-warning">Pending</span>
                        </td>
                        <td><span className="badge bg-primary">Check-In</span></td>
                      </tr>
                      <tr onClick={() => handleView(patients[2])}>
                        <td>02:00 PM</td>
                        <td>Michael Brown</td>
                        <td>Consultation</td>
                        <td>
                          <span className="badge bg-warning">In Progress</span>
                        </td>
                        <td><span className="badge bg-primary">Check-In</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Resource Allocation */}
            <div className="card mt-4">
              <div className="card-body">
                <h5 className="card-title mb-4">Resource Allocation</h5>
                <div className="row g-3">
                  <div className="col-12 col-sm-6 col-md-4">
                    <div className="dashboard-resource-card p-3 border rounded">
                      <h6>Room 101</h6>
                      <p className="text-muted mb-2">General Checkup</p>
                      <span className="badge bg-success">Available</span>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <div className="dashboard-resource-card p-3 border rounded">
                      <h6>Room 102</h6>
                      <p className="text-muted mb-2">Surgery</p>
                      <span className="badge bg-danger">Occupied</span>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <div className="dashboard-resource-card p-3 border rounded">
                      <h6>Room 103</h6>
                      <p className="text-muted mb-2">Dental</p>
                      <span className="badge bg-warning">Maintenance</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-12 col-lg-4">
            {/* Staff Availability */}
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title mb-4">Staff Availability</h5>
                <div className="dashboard-staff-list">
                  <div className="dashboard-staff-item d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
                    <div className="d-flex align-items-center">
                      <img
                        src="https://i.ibb.co/N2s9Sh2D/male-doctor.webp"
                        className="rounded-circle border border-dark"
                        alt="Dr. Emily White"
                        width="40"
                        height="40"
                      />
                      <div className="staff-info ms-3">
                        <h6 className="mb-0">Dr. Emily White</h6>
                        <span className="text-muted small">
                          General Practitioner
                        </span>
                      </div>
                    </div>
                    <span className="badge bg-success">Available</span>
                  </div>
                  <div className="dashboard-staff-item d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
                    <div className="d-flex align-items-center">
                      <img
                        src="https://i.ibb.co/N2s9Sh2D/male-doctor.webp"
                        className="rounded-circle border border-dark"
                        alt="Dr. James Miller"
                        width="40"
                        height="40"
                      />
                      <div className="staff-info ms-3">
                        <h6 className="mb-0">Dr. James Miller</h6>
                        <span className="text-muted small">Dentist</span>
                      </div>
                    </div>
                    <span className="badge bg-danger">Busy</span>
                  </div>
                  <div className="dashboard-staff-item d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
                    <div className="d-flex align-items-center">
                      <img
                        src="https://i.ibb.co/N2s9Sh2D/male-doctor.webp"
                        className="rounded-circle border border-dark"
                        alt="Nurse Sarah"
                        width="40"
                        height="40"
                      />
                      <div className="staff-info ms-3">
                        <h6 className="mb-0">Nurse Sarah</h6>
                        <span className="text-muted small">Head Nurse</span>
                      </div>
                    </div>
                    <span className="badge bg-warning">Break</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <div className="card-body">
                <h5 className="card-title mb-4">Quick Actions</h5>
                <div className="row g-2">
                  <div className="col-6">
                    <Link to="/appointment"><button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
                      <i className="bi bi-calendar mb-2 fs-4"></i>
                      Schedule
                    </button></Link>
                  </div>
                  <div className="col-6">
                    <Link to="/appointment"><button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
                      <i className="bi bi-arrow-repeat mb-2 fs-4"></i>
                      Reschedule
                    </button></Link>
                  </div>
                  <div className="col-6">
                    <Link to="/notification">
                      <button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
                        <i className="bi bi-bell mb-2 fs-4"></i>
                        Notify
                      </button>
                    </Link>
                  </div>
                  <div className="col-6">
                    <Link to="/reportinganalytics"><button className="btn btn-light w-100 dashboard-quick-action d-flex flex-column align-items-center justify-content-center p-3">
                      <i className="bi bi-file-text mb-2 fs-4"></i>
                      Reports
                    </button></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;