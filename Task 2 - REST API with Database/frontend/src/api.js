
export const getBooks = async () => {
   const response = await fetch("http://localhost:5000/api/books", {
    method: "GET",
   })
   return await response.json();
}