import React, { createContext, useState } from 'react';

// Context banayein
export const CounterContext = createContext();

// Provider component
export const CounterProvider = ({ children }) => {
  const [showModal, setShowModal] = useState(true);

  return (
    <CounterContext.Provider value={{ showModal, setShowModal }}>
      {children}
    </CounterContext.Provider>
  );
};