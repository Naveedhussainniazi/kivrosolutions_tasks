import { deleteBooks, getBooks, updateBook } from "../api/booksApi";
import { useEffect, useState } from "react";

const GetBooks = ({booksdata, setBooksdata}) => {
  const [deletedata, setDeleteData] = useState();


  // show all books //
  const getBooksData = async () => {
    const res = await getBooks();
    setBooksdata(res.data);
  };

  // delete book from the book list //
  const deleteBook = async (id) => {
    const res = await deleteBooks(id);
    const updateDeleteList = booksdata.filter((e) => {
      return e._id !== id;
    });
    setBooksdata(updateDeleteList);
    
  };




  useEffect(() => {
    getBooksData()
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 shadow-md">
      <h1 className="text-3xl text-gray-700 mb-4 mt-2 uppercase">Book Lists</h1>
      <table className="min-w-full divide-y divide-gray-200 bg-white">
        {/* Table Header */}
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Title
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Author
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Year
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Update
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Delete
            </th>
          </tr>
        </thead>

        <tbody className="divide-y text-left divide-gray-200">
          {booksdata.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium text-sm">
                {book.title}
              </td>

              <td className="px-6 py-4 whitespace-nowrap text-gray-700 text-sm">
                {book.author}
              </td>

              <td className="px-6 py-4 whitespace-nowrap text-gray-700 text-sm">
                {book.year}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-white text-md">
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg 
             transition transform duration-200 
             hover:bg-green-700 hover:scale-105">
                  Edit
                </button>
              </td>

              <td className="px-6 py-4 whitespace-nowrap text-white text-md ">
                <button
                  className="bg-red-600 text-white px-4 py-2 rounded-lg 
             transition transform duration-200 
             hover:bg-red-700 hover:scale-105"
                  onClick={() => deleteBook(book._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GetBooks;
