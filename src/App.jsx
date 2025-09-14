import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Contacts from './components/contacts/contacts';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Contacts />} /> 
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </Router>
  );
}

export default App;

