import React, { useState } from 'react';
import './App.css';

function App() {
  const [student, setStudent] = useState({
    name: "Alex Johnson",
    id: "S12345",
    major: "Computer Science",
    email: "alex.j@university.edu",
    gpa: "3.8"
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(student);

  const handleSave = () => {
    setStudent(formData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="App">
      <div className="profile-container">
        <h2>Smart Student Profile</h2>
        
        <div className="card">
          {!isEditing ? (
            <div className="view-mode">
              <div className="avatar">{student.name.charAt(0)}</div>
              <p><strong>Name:</strong> {student.name}</p>
              <p><strong>ID:</strong> {student.id}</p>
              <p><strong>Major:</strong> {student.major}</p>
              <p><strong>Email:</strong> {student.email}</p>
              <p><strong>GPA:</strong> {student.gpa}</p>
              <button className="edit-btn" onClick={() => {
                setFormData(student);
                setIsEditing(true);
              }}>
                Edit Profile
              </button>
            </div>
          ) : (
            <div className="edit-mode">
              <h3>Edit Details</h3>

              <label>Full Name</label>
              <input name="name" value={formData.name} onChange={handleChange} />

              <label>Major</label>
              <input name="major" value={formData.major} onChange={handleChange} />

              <label>Email</label>
              <input name="email" value={formData.email} onChange={handleChange} />

              <label>GPA</label>
              <input name="gpa" value={formData.gpa} onChange={handleChange} />

              <div className="button-group">
                <button className="save-btn" onClick={handleSave}>Save</button>
                <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;