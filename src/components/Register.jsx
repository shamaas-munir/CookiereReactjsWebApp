import React, { useState } from "react";
import './register.css';
const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    area: "",
    gender: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <div
      className="register-wrapper"
      style={{ paddingTop: "140px", paddingBottom: "60px" }} 
    >
      <div className="register-container">
        <div className="form-section">
          <div className="register-card">
            <h2 className="register-title">Join Cookiere 🍪</h2>

            <form onSubmit={handleSubmit}>
              
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

            
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="03XX-XXXXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

             
              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

             
              <div className="form-group">
                <label>Area</label>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Area</option>
                  <option value="DHA">DHA</option>
                  <option value="Gulberg">Gulberg</option>
                  <option value="Johar Town">Johar Town</option>
                  <option value="Model Town">Model Town</option>
                </select>
              </div>

              <div className="form-group">
                <label>Gender</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Male"
                      checked={formData.gender === "Male"}
                      onChange={handleChange}
                      required
                    />
                    Male
                  </label>

                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Female"
                      checked={formData.gender === "Female"}
                      onChange={handleChange}
                    />
                    Female
                  </label>
                </div>
              </div>

              <button className="register-btn" type="submit">
                Create Account
              </button>
            </form>
          </div>
        </div>

  
        {submittedData && (
          <div className="result-section">
            <div className="result-card">
              <h3>Submitted Data 🍪</h3>
              <p><strong>Name:</strong> {submittedData.name}</p>
              <p><strong>Email:</strong> {submittedData.email}</p>
              <p><strong>Phone:</strong> {submittedData.phone}</p>
               <p><strong>Address:</strong> {submittedData.address}</p>
              <p><strong>Area:</strong> {submittedData.area}</p>
              <p><strong>Gender:</strong> {submittedData.gender}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
