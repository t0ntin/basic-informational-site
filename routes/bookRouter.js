import express from 'express';


const bookRouter = express.Router();

bookRouter.get('/', (req, res) => {
  res.send('All books');
});

bookRouter.get('/:bookID', (req, res) => {
  const {bookID} = req.params;
  res.send(`Book ID: ${bookID}`);
});

export default bookRouter;