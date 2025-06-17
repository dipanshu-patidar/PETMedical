import React, { useState } from "react";

const AddNewPatient = ({ onSubmit, onCancel }) => {
  // State to store form data
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    dob: "",
    gender: "",
    type: "",
    breed: "",
    weight: "",
    reproductionStatus: "",
    owner: "", // Adding owner field which wasn't explicitly in the form
    phone: "",
    email: "",
    appointmentId: "",
    status: "active", // Default status
    imageUrl: "/api/placeholder/40/40", // Default image
    lastVisit: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  });

  // Handle image upload
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({
          ...formData,
          imageUrl: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    
    // Map form field ids to state property names
    const fieldMap = {
      "pet-name": "name",
      "pet-age": "age",
      "pet-dob": "dob",
      "pet-gender": "gender",
      "pet-species": "type",
      "pet-breed": "breed",
      "pet-weight": "weight",
      "pet-reproduction": "reproductionStatus",
      "owner-name": "owner",
      "phone-number": "phone",
      "email-id": "email",
      "appointment-id": "appointmentId",
    };
    
    const field = fieldMap[id] || id;
    
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add any validation here if needed
    
    // Call the onSubmit prop with the form data
    onSubmit(formData);
  };

  return (
    <>
      <div className="container py-5">
        <div className="pet-form-container">
          <h2 className="pet-form-title">Pet Registration Form</h2>
          <p className="pet-form-subtitle">
            Please fill in your pet's information
          </p>
          <div className="pet-upload-photo">
            <label htmlFor="pet-photo">
              {imagePreview ? (
                <img 
                  src={imagePreview} 
                  alt="Pet Preview" 
                  style={{ width: "100px", height: "100px", borderRadius: "50%" }}
                />
              ) : (
                <i className="bi bi-camera-fill fs-3" />
              )}
            </label>
            <input 
              type="file" 
              id="pet-photo" 
              onChange={handleImageChange}
            />
          </div>
          <p className="text-center">Upload pet photo</p>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col mb-3">
                <label htmlFor="pet-name" className="form-label">
                  Pet Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="pet-name"
                  placeholder="Enter pet name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col mb-3">
                <label htmlFor="pet-age" className="form-label">
                  Pet Age
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="pet-age"
                  placeholder="Enter pet age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="row">
              <div className="col mb-3">
                <label htmlFor="pet-dob" className="form-label">
                  Pet DOB(date of birth)
                </label>
                <input
                  type="date"
                  className="form-control"
                  id="pet-dob"
                  placeholder="Enter date of birth"
                  value={formData.dob}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col mb-3">
                <label htmlFor="pet-gender" className="form-label">
                  Pet Gender
                </label>
                <select
                  className="form-select"
                  id="pet-gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col mb-3">
                <label htmlFor="pet-species" className="form-label">
                  Pet Species
                </label>
                <select 
                  className="form-select" 
                  id="pet-species"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Pet Species</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                </select>
              </div>
              <div className="col mb-3">
                <label htmlFor="pet-breed" className="form-label">
                  Pet Breed
                </label>
                <select 
                  className="form-select" 
                  id="pet-breed"
                  value={formData.breed}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Pet Breed</option>
                  {formData.type === "Dog" ? (
                    <>
                      <option value="Jack Russell">Jack Russell</option>
                      <option value="Golden Retriever">Golden Retriever</option>
                      <option value="German Shepherd">German Shepherd</option>
                    </>
                  ) : formData.type === "Cat" ? (
                    <>
                      <option value="American Bobtail">American Bobtail</option>
                      <option value="Bengal">Bengal</option>
                      <option value="Bombay">Bombay</option>
                      <option value="Siamese">Siamese</option>
                      <option value="Persian">Persian</option>
                    </>
                  ) : null}
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col mb-3">
                <label htmlFor="pet-weight" className="form-label">
                  Pet Weight:
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="pet-weight"
                  placeholder="Enter pet weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col mb-3">
                <label htmlFor="pet-reproduction" className="form-label">
                  Pet Reproduction Status
                </label>
                <select 
                  className="form-select" 
                  id="pet-reproduction"
                  value={formData.reproductionStatus}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Pet Reproduction Status</option>
                  <option value="Spay">Spay</option>
                  <option value="Neuter">Neuter</option>
                  <option value="Intact">Intact</option>
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col mb-3">
                <label htmlFor="owner-name" className="form-label">
                  Owner Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="owner-name"
                  placeholder="Enter owner name"
                  value={formData.owner}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="row">
              <div className="col mb-3">
                <label htmlFor="phone-number" className="form-label">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="form-control"
                  id="phone-number"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col mb-3">
                <label htmlFor="email-id" className="form-label">
                  Email ID
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email-id"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="appointment-id" className="form-label">
                Appointment ID
              </label>
              <input
                type="text"
                className="form-control"
                id="appointment-id"
                placeholder="Enter appointment ID"
                value={formData.appointmentId}
                onChange={handleInputChange}
              />
            </div>
            <div className="d-flex justify-content-between">
              <button 
                type="button" 
                className="btn btn-outline-secondary" 
                onClick={onCancel}
              >
                Cancel
              </button>
              <button type="submit" className="btn pet-register-btn">
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddNewPatient;