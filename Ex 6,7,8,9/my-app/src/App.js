// src/App.js
import React from 'react';
import './App.css';
import Welcome from './Welcome';
import RandomObject from './RandomObject';
import StudentAnalysis from './StudentAnalysis';

function App() {
  return (
    <div className="App">
      <Welcome />
      <hr />
      <RandomObject />
      <hr />
      <StudentAnalysis />
    </div>
  );
}

export default App;