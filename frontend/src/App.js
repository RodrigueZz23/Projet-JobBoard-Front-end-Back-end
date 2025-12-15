// OK

import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Login from './Login'; 
import Register from './Register';
import LearnMore from './LearnMore';
import Apply from './Apply';
import Admin from './Admin';
import EditProfile from './EditProfile';


class App extends Component {
  render() {
    return (
      <Router>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/advertisement/:adId" element={<LearnMore />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/edit-profile" element={<EditProfile />} />
          </Routes>
        </main>
      </Router>
    );
  }
}

export default App;
