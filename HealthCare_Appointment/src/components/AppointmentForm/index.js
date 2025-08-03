import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';


const AppointmentForm = ({ doctor }) => {
  const [form, setForm] = useState({ name: '', email: '', dateTime: '' });
  const { setAppointmentDetails } = useContext(AppContext);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setAppointmentDetails({ ...form, doctor });
    navigate('/confirmation');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="mb-3">
        <label className="form-label">Patient Name</label>
        <input type="text" name="name" className="form-control" required onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" name="email" className="form-control" required onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label className="form-label">Appointment Date & Time</label>
        <input type="datetime-local" name="dateTime" className="form-control" required onChange={handleChange} />
      </div>
      <button type="submit" className="btn btn-success">Book Appointment</button>
    </form>
  );
};

export default AppointmentForm;
