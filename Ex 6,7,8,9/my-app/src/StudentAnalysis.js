// src/StudentAnalysis.js
import React, { useState } from 'react';

// Dataset: 10 student JSON objects
const students = [
  { id: 1, name: "Aarav Shah",      age: 20, marks: 88, department: "CSE", attendance: 92 },
  { id: 2, name: "Priya Patel",     age: 21, marks: 74, department: "ECE", attendance: 85 },
  { id: 3, name: "Rohan Mehta",     age: 19, marks: 55, department: "ME",  attendance: 60 },
  { id: 4, name: "Sneha Joshi",     age: 22, marks: 95, department: "CSE", attendance: 98 },
  { id: 5, name: "Kiran Desai",     age: 20, marks: 40, department: "CE",  attendance: 55 },
  { id: 6, name: "Anjali Verma",    age: 21, marks: 67, department: "ECE", attendance: 78 },
  { id: 7, name: "Vikram Nair",     age: 22, marks: 82, department: "CSE", attendance: 88 },
  { id: 8, name: "Meera Iyer",      age: 20, marks: 91, department: "ME",  attendance: 95 },
  { id: 9, name: "Arjun Rao",       age: 19, marks: 48, department: "CE",  attendance: 62 },
  { id: 10, name: "Divya Krishnan", age: 21, marks: 76, department: "CSE", attendance: 80 },
];

// ─── Array Method Results ───────────────────────────────────────────────

// 1. .map() — extract names and marks as a new array
const namesAndMarks = students.map(s => ({
  name: s.name,
  marks: s.marks,
  result: s.marks >= 50 ? 'Pass' : 'Fail'
}));

// 2. .filter() — students who passed (marks >= 50) AND attendance >= 75
const eligibleStudents = students.filter(s => s.marks >= 50 && s.attendance >= 75);

// 3. .reduce() — calculate average marks
const averageMarks = (
  students.reduce((acc, s) => acc + s.marks, 0) / students.length
).toFixed(2);

// 4. .find() — find first student with marks > 90
const topScorer = students.find(s => s.marks > 90);

// 5. .sort() — sort by marks descending (highest first)
const sortedByMarks = [...students].sort((a, b) => b.marks - a.marks);

// ─── Subcomponent: Table ────────────────────────────────────────────────
function StudentTable({ data, columns, title }) {
  return (
    <div style={sectionStyle}>
      <h3 style={sectionTitle}>{title}</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col} style={thStyle}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} style={i % 2 === 0 ? evenRow : oddRow}>
              {Object.values(row).map((val, j) => (
                <td key={j} style={tdStyle}>{String(val)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────
function StudentAnalysis() {
  const [activeSection, setActiveSection] = useState('all');

  const sections = ['all', 'map', 'filter', 'reduce', 'find', 'sort'];

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Student Dataset Analysis</h1>
      <p style={subheading}>Using JavaScript Array Methods in React</p>

      {/* Navigation Buttons */}
      <div style={navStyle}>
        {sections.map(sec => (
          <button
            key={sec}
            onClick={() => setActiveSection(sec)}
            style={activeSection === sec ? activeBtn : btnStyle}
          >
            {sec === 'all' ? 'Show All' : `.${sec}()`}
          </button>
        ))}
      </div>

      {/* 0. Full Dataset */}
      {(activeSection === 'all') && (
        <StudentTable
          title="Full Student Dataset"
          columns={['ID', 'Name', 'Age', 'Marks', 'Department', 'Attendance %']}
          data={students.map(s => ({
            id: s.id, name: s.name, age: s.age,
            marks: s.marks, department: s.department, attendance: s.attendance
          }))}
        />
      )}

      {/* 1. .map() */}
      {(activeSection === 'map') && (
        <StudentTable
          title=".map() — Extract Names, Marks & Pass/Fail Status"
          columns={['Name', 'Marks', 'Result']}
          data={namesAndMarks}
        />
      )}

      {/* 2. .filter() */}
      {(activeSection === 'filter') && (
        <StudentTable
          title=".filter() — Students with Marks ≥ 50 AND Attendance ≥ 75%"
          columns={['ID', 'Name', 'Marks', 'Department', 'Attendance %']}
          data={eligibleStudents.map(s => ({
            id: s.id, name: s.name, marks: s.marks,
            department: s.department, attendance: s.attendance
          }))}
        />
      )}

      {/* 3. .reduce() */}
      {(activeSection === 'reduce') && (
        <div style={sectionStyle}>
          <h3 style={sectionTitle}>.reduce() — Calculate Average Marks</h3>
          <div style={resultCard}>
            <p style={{ fontSize: '18px' }}>
              Total Students: <strong>{students.length}</strong>
            </p>
            <p style={{ fontSize: '18px' }}>
              Sum of All Marks:{' '}
              <strong>{students.reduce((acc, s) => acc + s.marks, 0)}</strong>
            </p>
            <p style={{ fontSize: '24px', color: '#4CAF50' }}>
              Average Marks: <strong>{averageMarks}</strong>
            </p>
          </div>
        </div>
      )}

      {/* 4. .find() */}
      {(activeSection === 'find') && (
        <div style={sectionStyle}>
          <h3 style={sectionTitle}>.find() — First Student with Marks &gt; 90</h3>
          {topScorer ? (
            <div style={resultCard}>
              {Object.entries(topScorer).map(([key, val]) => (
                <p key={key} style={{ margin: '6px 0', fontSize: '16px' }}>
                  <strong style={{ textTransform: 'capitalize' }}>{key}:</strong> {val}
                </p>
              ))}
            </div>
          ) : (
            <p>No student found with marks above 90.</p>
          )}
        </div>
      )}

      {/* 5. .sort() */}
      {(activeSection === 'sort') && (
        <StudentTable
          title=".sort() — Students Ranked by Marks (Highest → Lowest)"
          columns={['Rank', 'Name', 'Marks', 'Department']}
          data={sortedByMarks.map((s, i) => ({
            rank: i + 1, name: s.name,
            marks: s.marks, department: s.department
          }))}
        />
      )}
    </div>
  );
}

// ─── Styles ─────────────────────────────────────────────────────────────
const containerStyle = {
  maxWidth: '800px', margin: '0 auto',
  padding: '20px', fontFamily: 'Arial, sans-serif'
};
const headingStyle = {
  textAlign: 'center', color: '#333', marginBottom: '4px'
};
const subheading = {
  textAlign: 'center', color: '#888', marginBottom: '20px'
};
const navStyle = {
  display: 'flex', gap: '10px',
  flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px'
};
const btnStyle = {
  padding: '8px 16px', fontSize: '14px', cursor: 'pointer',
  backgroundColor: '#eee', border: '1px solid #ccc',
  borderRadius: '6px', fontFamily: 'monospace'
};
const activeBtn = {
  ...btnStyle, backgroundColor: '#4CAF50',
  color: 'white', border: '1px solid #4CAF50'
};
const sectionStyle = { marginBottom: '30px' };
const sectionTitle = {
  color: '#444', borderBottom: '2px solid #4CAF50',
  paddingBottom: '6px', fontFamily: 'monospace'
};
const tableStyle = {
  width: '100%', borderCollapse: 'collapse', fontSize: '14px'
};
const thStyle = {
  backgroundColor: '#4CAF50', color: 'white',
  padding: '10px', textAlign: 'left', border: '1px solid #ddd'
};
const tdStyle = { padding: '8px 10px', border: '1px solid #ddd' };
const evenRow = { backgroundColor: '#f9f9f9' };
const oddRow  = { backgroundColor: '#ffffff' };
const resultCard = {
  border: '1px solid #ddd', borderRadius: '10px',
  padding: '20px', backgroundColor: '#f0fff0',
  maxWidth: '400px', margin: '0 auto'
};

export default StudentAnalysis;