import React, { useEffect, useState } from 'react'
import BookTable from './components/BookTable'
// import {getBooks} from './api.js';
import axios from 'axios';
import { getBooks } from './api';

const App = () => {

  const [books, setBooks] = useState(null)
  // const [books, setBook] = useState(null);
  // useEffect(() => {
  //   getBooks().then(books => setBook(books))
  // }, []);

  const getApiData = async () => {
    try {
      const res = await axios.get("/books");
      setBooks(res.data);
    } catch (error) {
      console.log(error.messege);
    }
  }

  useEffect(() => {
    getApiData();
  },[]);
  
  return (
    <>

    {/* {books ? books.map((e)=> <li>{e.title}</li>) : <p>No Books here!</p>} */}
    
    {setBooks.map((book) => {
      const {title, author, genre, year} = books;
      return(
        <div key={id}> 
        <span>{title},{author}, {genre}, {year}</span>
        </div>
      )

    })}

    </>
  )
}

export default App