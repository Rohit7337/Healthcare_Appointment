import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import AppointmentForm from './components/AppointmentForm';
import DoctorCard from './components/DoctorCard';
import SearchBar from './components/SearchBar';
import AppProvider, { AppContext } from './context/AppContext';
import doctorsData from './data/doctors.json';
import './App.css';

const Home = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const filteredDoctors = doctorsData.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
<div className="container py-5 text-center">
  <h1 className="mb-4">Find a Doctor</h1>

  <div className="mb-5 w-50 mx-auto">
    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
  </div>

  <div className="row justify-content-center">
    {filteredDoctors.map((doc) => (
      <div key={doc.id} className="col-md-8">
        <DoctorCard doctor={doc} />
      </div>
    ))}
    {filteredDoctors.length === 0 && <p>No doctors found.</p>}
  </div>
</div>

  );
};


const DoctorProfile = () => {
  const { selectedDoctor } = React.useContext(AppContext);

  if (!selectedDoctor) return <div className="container mt-4">Doctor not found.</div>;

  return (
    <div className="container mt-4">
      <h2>{selectedDoctor.name}</h2>
      <p><strong>Specialization:</strong> {selectedDoctor.specialization}</p>
      <p><strong>Details:</strong> {selectedDoctor.details}</p>
      <AppointmentForm doctor={selectedDoctor} />
    </div>
  );
};

const Confirmation = () => (
  <div className="container d-flex flex-column justify-content-center align-items-center vh-100">
    <h2 className="text-success mb-3">🎉 Appointment Booked Successfully!</h2>
    <p className="lead">We have received your appointment details. You will be contacted shortly.</p>
  </div>
);

const App = () => (
  <AppProvider>
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </Router>
  </AppProvider>
);

export default App;
