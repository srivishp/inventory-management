import "./App.css";
import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    serialNumber: "",
    model: "",
    make: "",
    employeeId: "",
    employeeContact: "",
    manager: "",
    managerContact: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <div className="App">
      <div className="App-container">
        <h1>Inventory Management Form</h1>
        <form onSubmit={handleSubmit} className="App-form">
          <div className="form-group">
            <label htmlFor="serialNumber">Serial Number</label>
            <input
              type="text"
              id="serialNumber"
              name="serialNumber"
              value={formData.serialNumber}
              onChange={handleChange}
              placeholder="Enter serial number"
              pattern="[a-zA-Z0-9]*"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="model">Model</label>
            <input
              type="text"
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="Enter model"
              pattern="[a-zA-Z0-9]*"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="make">Make</label>
            <input
              type="text"
              id="make"
              name="make"
              value={formData.make}
              onChange={handleChange}
              placeholder="Enter make"
              pattern="[a-zA-Z0-9]*"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="employeeId">Employee ID</label>
            <input
              type="text"
              id="employeeId"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              placeholder="Enter employee ID"
              pattern="[a-zA-Z0-9]*"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="employeeContact">Employee Contact</label>
            <input
              type="text"
              id="employeeContact"
              name="employeeContact"
              value={formData.employeeContact}
              onChange={handleChange}
              placeholder="Enter employee contact"
              pattern="[a-zA-Z0-9]*"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="manager">Manager</label>
            <input
              type="text"
              id="manager"
              name="manager"
              value={formData.manager}
              onChange={handleChange}
              placeholder="Enter manager name"
              pattern="[a-zA-Z0-9]*"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="managerContact">Manager Contact</label>
            <input
              type="text"
              id="managerContact"
              name="managerContact"
              value={formData.managerContact}
              onChange={handleChange}
              placeholder="Enter manager contact"
              pattern="[a-zA-Z0-9]*"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
