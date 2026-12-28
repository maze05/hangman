
import { useState } from "react";
import "./UserRegistration.css";

const hobbies = [
  { value: "music", name: "Music" },
  { value: "movie", name: "Movies" },
  { value: "plastic-model", name: "Plastic Model" },
];

const genders = [
  { value: "male", name: "Male" },
  { value: "female", name: "Female" },
  { value: "others", name: "Others" },
];

const jobs = {
  Accounting: ["Accountant", "Auditor", "Finance Manager"],
  IT: ["Programmer", "Web Developer", "System Analyst"],
  HR: ["HR Officer", "Recruiter", "HR Manager"],
  Marketing: ["Marketing Officer", "Sales Manager", "Digital Marketer"],
};

const defaultForm = {
  username: "",
  firstname: "",
  lastname: "",
  gender: "",
  hobbies: [],
  department: "",
  job: "",
};

function UserRegistration() {
  const [formData, setFormData] = useState(defaultForm);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "department") {
      setFormData({
        ...formData,
        department: value,
        job: "",
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleHobbyChange = (e) => {
    const { value, checked } = e.target;

    setFormData({
      ...formData,
      hobbies: checked
        ? [...formData.hobbies, value]
        : formData.hobbies.filter((hobby) => hobby !== value),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData({ ...formData });
  };

  const handleReset = () => {
    setFormData(defaultForm);
    setSubmittedData(null);
  };

  return (
    <div className="registration-page">
      <div className="registration-card">
        <h2>User Registration</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="firstname">Firstname</label>
            <input
              type="text"
              id="firstname"
              name="firstname"
              className="form-control"
              value={formData.firstname}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastname">Lastname</label>
            <input
              type="text"
              id="lastname"
              name="lastname"
              className="form-control"
              value={formData.lastname}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <div className="option-group">
              {genders.map((gender) => (
                <label key={gender.value}>
                  <input
                    type="radio"
                    name="gender"
                    value={gender.value}
                    checked={formData.gender === gender.value}
                    onChange={handleChange}
                    required
                  />
                  {gender.name}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Hobbies</label>
            <div className="option-group">
              {hobbies.map((hobby) => (
                <label key={hobby.value}>
                  <input
                    type="checkbox"
                    value={hobby.value}
                    checked={formData.hobbies.includes(hobby.value)}
                    onChange={handleHobbyChange}
                  />
                  {hobby.name}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              className="form-control"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              {Object.keys(jobs).map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="job">Job Position</label>
            <select
              id="job"
              name="job"
              className="form-control"
              value={formData.job}
              onChange={handleChange}
              disabled={!formData.department}
              required
            >
              <option value="">Select Job Position</option>
              {formData.department &&
                jobs[formData.department].map((job) => (
                  <option key={job} value={job}>
                    {job}
                  </option>
                ))}
            </select>
          </div>

          <div className="form-buttons">
            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Reset
            </button>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </div>
        </form>

        {submittedData && (
          <div className="submitted-info">
            <h3>Submitted Information</h3>
            <p>Username: {submittedData.username}</p>
            <p>Firstname: {submittedData.firstname}</p>
            <p>Lastname: {submittedData.lastname}</p>
            <p>
              Hobbies:{" "}
              {submittedData.hobbies
                .map(
                  (hobby) =>
                    hobbies.find((item) => item.value === hobby)?.name
                )
                .join(", ")}
            </p>
            <p>Gender: {submittedData.gender}</p>
            <p>Department: {submittedData.department}</p>
            <p>Job: {submittedData.job}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserRegistration;
