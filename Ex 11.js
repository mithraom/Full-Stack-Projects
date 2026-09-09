// Select the database to use
use('CollegeDB');

// Clear any existing data first (avoids duplicates from previous runs)
db.Students.deleteMany({});


// ==================== PART (a): Insert Documents ====================

// Insert one student document
db.Students.insertOne({
  regNo: "101",
  name: "Arun Kumar",
  department: "CSE",
  cgpa: 8.5
});

// Insert three more student documents
db.Students.insertMany([
  { regNo: "102", name: "Divya S", department: "ECE", cgpa: 7.8 },
  { regNo: "103", name: "Karthik R", department: "CSE", cgpa: 9.1 },
  { regNo: "104", name: "Meena P", department: "IT", cgpa: 6.9 }
]);

// Display all documents
db.Students.find().toArray();


// ==================== PART (b): Query Operators ====================

// Display all students
db.Students.find().toArray();

// Students in CSE department
db.Students.find({ department: "CSE" }).toArray();

// Students with CGPA greater than 8.0
db.Students.find({ cgpa: { $gt: 8.0 } }).toArray();

// Only name and cgpa fields (projection)
db.Students.find({}, { name: 1, cgpa: 1, _id: 0 }).toArray();

// Sort by CGPA descending
db.Students.find().sort({ cgpa: -1 }).toArray();


// ==================== PART (c): Update & Delete ====================

// Update CGPA of a student (Divya S, regNo 102)
db.Students.updateOne(
  { regNo: "102" },
  { $set: { cgpa: 8.2 } }
);
db.Students.find().toArray();

// Add 'email' field to all students
db.Students.updateMany(
  {},
  { $set: { email: "notprovided@college.edu" } }
);
db.Students.find().toArray();

// Delete a student document (Meena P, regNo 104)
db.Students.deleteOne({ regNo: "104" });
db.Students.find().toArray();