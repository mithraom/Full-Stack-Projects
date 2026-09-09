// src/RandomObject.js
import React, { useState } from 'react';
import DisplayObject from './DisplayObject';

function RandomObject() {

  // Stage 2 (Q3): Array of 10 JSON objects — entity chosen: Books
  const books = [
    { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, genre: "Fantasy" },
    { id: 2, title: "1984", author: "George Orwell", year: 1949, genre: "Dystopian" },
    { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, genre: "Fiction" },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen", year: 1813, genre: "Romance" },
    { id: 5, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, genre: "Tragedy" },
    { id: 6, title: "Moby Dick", author: "Herman Melville", year: 1851, genre: "Adventure" },
    { id: 7, title: "War and Peace", author: "Leo Tolstoy", year: 1869, genre: "Historical" },
    { id: 8, title: "Brave New World", author: "Aldous Huxley", year: 1932, genre: "Dystopian" },
    { id: 9, title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951, genre: "Fiction" },
    { id: 10, title: "Crime and Punishment", author: "Fyodor Dostoevsky", year: 1866, genre: "Philosophical" },
  ];

  // Stage 2 (Q4): Log array to console to verify structure
  console.log("Books array:", books);

  // Stage 3 (Q5): useState to hold the currently selected object
  const [selectedBook, setSelectedBook] = useState(null);

  // Stage 3 (Q6): Function to randomly pick one object and update state
  const pickRandomBook = () => {
    const randomIndex = Math.floor(Math.random() * books.length);
    setSelectedBook(books[randomIndex]);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      {/* Stage 1 (Q1): Simple JSX heading */}
      <h1>Welcome to RandomObject Component</h1>

      {/* Stage 3 (Q7): Button that triggers random selection */}
      <button onClick={pickRandomBook} style={buttonStyle}>
        Show Random Object
      </button>

      {/* Stage 4 (Q9): Conditional rendering — only show after selection */}
      {selectedBook ? (
        <DisplayObject data={selectedBook} />
      ) : (
        <p>Click the button to display a random book.</p>
      )}
    </div>
  );
}

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  cursor: 'pointer',
  backgroundColor: '#4CAF50',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  marginTop: '10px',
};

export default RandomObject;