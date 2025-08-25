import { getAuthorById as getAuthorByIdFromDB } from "../db.js";
import {CustomNotFoundError} from '../errors/customNotFoundError.js'


// Instead of a try/catch block, we throw a custom error which gets caught by this code: 
// app.use((err, req, res, next) => {
//   console.error(err);
//   res.status(500).send(err);
// });
// which goes inside the app.js file after all middleware.

const getAuthorById = async (req, res) => {
  const { authorId } = req.params;

  const author = await getAuthorByIdFromDB(Number(authorId));

  if (!author) {
    throw new CustomNotFoundError("Author not found");
  }

  res.send(`Author Name: ${author.name}`);
};

// Express controller (route handler)
// async function getAuthorById(req, res) {
//   const { authorId } = req.params;
// try {

//   const author = await getAuthorByIdFromDB(Number(authorId));

//   if (!author) {
//     // res.status(404).send("Author not found"); // Before we had this without throwing an error. There's no need to return with the error because the error stops execution.
//     // return;
//     throw new customNotFoundError('Author not found');
//   }
//   res.send(`Author Name: ${author.name}`);
// } catch (error) {
//   console.error("Error retrieving author:", error);
//   res.status(500).send("Internal Server Error");
// }

// }

export { getAuthorById };
