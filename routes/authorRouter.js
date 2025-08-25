import express from "express";
import { getAuthorById } from "../controllers/authorController.js";

const authorRouter = express.Router();

authorRouter.get("/:authorId", getAuthorById);

export default authorRouter;

// authorRouter.get("/:authorId", (req, res) => {
//   const { authorId } = req.params;
//   res.send(`Author ID: ${authorId}`);
// });