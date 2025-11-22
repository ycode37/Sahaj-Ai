import app from './app.js';
import { connectDB } from './db/index.js';
import { config } from 'dotenv';
config();

// Initialize connection immediately
connectDB();

// Define the port
const PORT = process.env.PORT || 5001;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
