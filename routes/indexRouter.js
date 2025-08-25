import express from 'express';

const indexRouter = express.Router();

// indexRouter.get('/', (req, res) => {
//   res.send('All indexes');
// });

indexRouter.get('/:index', (req, res) => {
  const {index} = req.params;
  res.send(`Index: ${index}`)
});


export default indexRouter;