import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();
  const { setSelectedDoctor } = useContext(AppContext);

  const handleViewProfile = () => {
    setSelectedDoctor(doctor);
    navigate(`/doctor/${doctor.id}`);
  };

  return (
    <div className="card mb-4 shadow-sm">
      <div className="row g-0">
        <div className="col-md-4">
          <img src={doctor.profileImage} className="img-fluid rounded-start h-100" alt={doctor.name} />
        </div>
        <div className="col-md-8 d-flex flex-column justify-content-center">
          <div className="card-body">
            <h5 className="card-title">{doctor.name}</h5>
            <p className="card-text">{doctor.specialization}</p>
            <p className="card-text">
              <small className={doctor.available ? 'text-success' : 'text-danger'}>
                {doctor.available ? 'Available' : 'Unavailable'}
              </small>
            </p>
            <button
              className="btn btn-book"
              onClick={handleViewProfile}
              disabled={!doctor.available}
            >
              {doctor.available ? 'Book Appointment' : 'Not Available'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;

