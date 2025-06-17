import React from "react";

const Notification = () => {
    return (
        <>
            <div className="container mt-4">
                {/* Appointment Confirmation */}
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                    🐾 <strong>Appointment Confirmed!</strong> You have a consultation booked
                    for <b>Tommy</b> on <b>18 June, 10:30 AM</b>.
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="alert"
                        aria-label="Close"
                    />
                </div>
                {/* Vaccination Reminder */}
                <div className="alert alert-warning alert-dismissible fade show" role="alert">
                    💉 <strong>Vaccination Due:</strong> <b>Bella</b>'s rabies vaccine is due on{" "}
                    <b>20 June</b>. Please schedule a visit.
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="alert"
                        aria-label="Close"
                    />
                </div>
                {/* Surgery Update */}
                <div className="alert alert-info alert-dismissible fade show" role="alert">
                    🏥 <strong>Surgery Completed:</strong> <b>Rocky</b>'s neutering surgery was
                    successful. Recovery instructions sent to your email.
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="alert"
                        aria-label="Close"
                    />
                </div>
                {/* Emergency Alert */}
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    🚨 <strong>Urgent:</strong> <b>Lucy</b> is showing signs of distress. Please
                    contact the vet immediately.
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="alert"
                        aria-label="Close"
                    />
                </div>
                {/* New Report Uploaded */}
                <div className="alert alert-primary alert-dismissible fade show" role="alert">
                    📄 <strong>Lab Report Available:</strong> The test report for <b>Max</b> has
                    been uploaded. View in Reports section.
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="alert"
                        aria-label="Close"
                    />
                </div>
            </div>

        </>
    );
};

export default Notification;
