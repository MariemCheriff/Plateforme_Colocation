import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import {
  Home,
  About,
  Login,
  Signup,
  Preferences,
  Dashboard,
  Matches,
  Chat,
  AddRoom,
  EditProfile,
  ProfilePreferences,
  EditPassword,
  Contact,
} from "./pages";


import ProtectedRoute from '../backend/middlewares/ProtectedRoute'; 


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/preferences" element={<ProtectedRoute><Preferences /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/matches" element={<ProtectedRoute><Matches /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/addroom" element={<ProtectedRoute><AddRoom /></ProtectedRoute>} />
        <Route path="/editprofile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
        <Route path="/editpreferences" element={<ProtectedRoute><ProfilePreferences /></ProtectedRoute>} />
        <Route path="/editpassword" element={<ProtectedRoute><EditPassword /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;
