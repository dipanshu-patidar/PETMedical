import React from "react";

const DoctorNotesHistory = () => {
    return (
        <>
            <div className="container bg-white rounded-3 shadow-sm p-3">
                <h4>Doctor Notes History</h4>
                <div className="table table-responsive mt-3">
                    <table class="table table-bordered table-hover">
                        <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Date</th>
                                <th scope="col">Discription</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">1</th>
                                <td>Jan 10, 2024</td>
                                <td>Follow-up consultation for hypertension</td>
                            </tr>
                            <tr>
                                <th scope="row">2</th>
                                <td>Dec 28, 2023</td>
                                <td>Annual physical examination</td>
                            </tr>
                            <tr>
                                <th scope="row">3</th>
                                <td>Dec 15, 2023</td>
                                <td>Acute bronchitis treatment</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default DoctorNotesHistory;
