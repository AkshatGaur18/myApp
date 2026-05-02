import express from 'express';
import cors from 'cors'; // Import cors

const app = express();

// Enable CORS so your React frontend can communicate with this backend
app.use(cors());

// Your original route
app.get('/', (req, res) => {
  res.send('Hello World');
});

// Add the new endpoint that React is looking for
app.get('/api/message', (req, res) => {
  // Send a JSON response with the 'message' property
  res.json({ message: "Hello from the Express backend!" }); 
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});