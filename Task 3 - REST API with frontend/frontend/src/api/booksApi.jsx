import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

export const getBooks = () => {
    return api.get("/books")
};

export const deleteBooks = (id) => {
    api.delete(`/books/${id}`)
    .then(res=> console.log(res))
    .catch(err => console.log(err.response.data))
};

export const postBook = async(book)=>{
    try {
        const res = await api.post("/books", book)
        return res.data?.data
    } catch (error) {
     return error.response.data.data   
    }
} 

export const updateBook = (id) => {
    api.updateBook(`/books/${id}`)
    .then(res => console.log(res.response.data))
    .catch(err => console.log(err))
};