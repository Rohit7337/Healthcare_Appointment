import React, { createContext, useState } from 'react';

export const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDetails, setAppointmentDetails] = useState(null);

  return (
    <AppContext.Provider value={{ selectedDoctor, setSelectedDoctor, appointmentDetails, setAppointmentDetails }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;

