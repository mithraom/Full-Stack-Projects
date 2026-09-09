// src/DisplayObject.js
import React from 'react';

// Stage 5 (Q10): Child component that receives selected object as props
function DisplayObject({ data }) {
  return (
    <div style={cardStyle}>
      <h3>Selected Object Details</h3>
      <table style={tableStyle}>
        <tbody>
          {/* Stage 4 (Q8): Object.entries() to dynamically render key-value pairs */}
          {Object.entries(data).map(([key, value]) => (
            <tr key={key}>
              <td style={cellStyle}><strong>{key}</strong></td>
              <td style={cellStyle}>{String(value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Stage 5 (Q11): basic inline-style "card" layout
const cardStyle = {
  border: '1px solid #ccc',
  borderRadius: '10px',
  padding: '16px',
  width: '350px',
  margin: '20px auto',
  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
  fontFamily: 'Arial, sans-serif',
  backgroundColor: '#f9f9f9',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
};

const cellStyle = {
  border: '1px solid #ddd',
  padding: '6px 10px',
  textAlign: 'left',
};

export default DisplayObject;