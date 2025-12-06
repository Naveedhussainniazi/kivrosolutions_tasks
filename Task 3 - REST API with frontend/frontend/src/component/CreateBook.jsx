import React, { useState } from "react";
import { postBook } from "../api/booksApi";


const CreateBook = ({ booksdata, setBooksdata }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !author || !year) {
      alert("Please fill all fields");
      return;
    }

   const data = await postBook({ title, author, year })
    // console.log(data)
    
    setTitle("");
    setAuthor("");
    setYear("");
    
    // refresh table
    setBooksdata(prev=> [data,...prev])
  };




  return (
    <>
      <div className="flex justify-center items-center gap-4">
        <img className="w-24 h-24 transition transform duration-500 hover:scale-110 hover:rotate-90" src="./public/logo.png" alt="library" /> 
        <h1 className="text-center text-6xl font-bold text-gray-800"> LIBRARY MANAGEMENT SYSTEM</h1>
      </div>

      <div className="bg-blue-900 py-12 rounded-b-md mt-2 mb-4">
        <form
          onSubmit={handleSubmit}
          className="flex justify-center items-center gap-3 py-4"
        >
          <label htmlFor="title" className="text-amber-100">Title:</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-48 px-3 py-2 border-none focus:outline-none focus:ring-0 bg-gray-100 rounded-md placeholder-gray-400 focus:placeholder-transparent"
            type="text"
            placeholder="Enter your book title"
          />

          <label htmlFor="author" className="text-amber-100">Author:</label>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-48 px-3 py-2 border-none focus:outline-none focus:ring-0 bg-gray-100 rounded-md placeholder-gray-400 focus:placeholder-transparent"
            type="text"
            placeholder="Enter book author"
          />

          <label htmlFor="year" className="text-amber-100">Year:</label>
          <input 
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className=" w-48 px-3 py-2 border-none focus:outline-none focus:ring-0 bg-gray-100 rounded-md placeholder-gray-400 focus:placeholder-transparent"
            type="number"
            placeholder="Enter publish year"
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg 
             transition transform duration-200 
             hover:bg-green-700 hover:scale-105"
          >
            ADD BOOK
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateBook;
