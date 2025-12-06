import express from 'express';
import cors from 'cors';
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173'
}))

app.post('/contact', (req, res) => {
  console.log('Backend Received Data:', req.body);
  
  //If data is missing..
  if (!req.body.name || !req.body.email) {
    // Send an error response back to the frontend with a specific status code 400
    return res.status(400).json({ success: false, message: 'Missing name or email' });
  }

  // If all is good
  res.status(200).json({ message: 'Data received successfully!', data: req.body });
});

app.listen(PORT, () => {
    console.log(`Server is runing on port ${PORT}`);
});