import { useEffect, useState } from 'react'
import './App.css'
import GetBooks from './component/GetBooks'
import CreateBook from './component/CreateBook'



function App() {

  const [booksdata, setBooksdata] = useState([]);


  return (
    <>
    <CreateBook booksdata={booksdata} setBooksdata={setBooksdata} />

    <GetBooks booksdata={booksdata} setBooksdata={setBooksdata} />


    </>
    
  )
}

export default App
