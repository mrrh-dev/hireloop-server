import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

// middlewire
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('home api of hireloop');
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
