import React, { useEffect, useState } from 'react'
import axios from 'axios';

const ContactForm = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  
  const handleSubmit = async (val) => {
    val.preventDefault();

    const formData = {name, email, msg};

    console.log(`Frontend from data before axios post:`, formData);

   try {
      // ... axios.post logic ...
      const response = await axios.post('http://localhost:5000/contact', formData);
      console.log('Backend Response Data:', response.data); 

      setName('');
      setEmail('');
      setMsg('');
      
    } catch (error) {

      console.error('Full Error Object:', error); 

      if (error.response) {
        // Server responded with a status code outside the 400 or 500
        console.error('Error Status:', error.response.status);
        console.error('Error Data (from backend):', error.response.data);
      }
    }

  };
  
  return (
    <div className='flex justify-center h-screen items-center'>

        <form onSubmit={handleSubmit} action="" className='flex flex-col w-md gap-2 shadow-lg py-8 px-5 border-white rounded-2xl '>

            <h1 className='uppercase text-3xl font-bold'>Contact Form</h1>

            <label htmlFor="name" className='text-gray-600 font-medium'>Name:</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className='border rounded-md' type="text" placeholder='Enter your name' />

            <label htmlFor="email" className='text-gray-600 font-medium'>Email:</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className='border rounded-md' type="email" placeholder='Enter your email' />

            <label htmlFor="msg" className='text-gray-600 font-medium'>Massege:</label>
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} className='border rounded-md' placeholder='Description' name="msg" id="msg" rows="10" cols='40'></textarea>

            <button type='submit' className='bg-gray-900 hover:bg-gray-800 px-2 py-4 text-amber-100 border rounded-md'>Submit</button>
        </form>
    </div>
  )
}

export default ContactForm