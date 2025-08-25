import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import authorRouter from './routes/authorRouter.js';
import bookRouter from './routes/bookRouter.js';
import indexRouter from './routes/indexRouter.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// set up ejs
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// ========== TESTING EJS =============
const links = [
  { href: "/", text: "Home" },
  { href: "about", text: "About" },
];

const users = ["Rose", "Cake", "Biff"];

app.get(/^\/$|\/index(\.html)?$/, (req, res) => {
  res.render('index', { links: links, users: users });
});

app.get(/^\/$|\/about(\.html)?$/, (req, res) => {
  res.render('about');
});

app.get(/^\/$|\/contact(\.html)?$/, (req, res) => {
  res.render('contact');
});

// ===========END OF TESTING EJS=======

const PORT = process.env.PORT || 8080;

app.use(express.static(path.join(__dirname, '/public')));

app.use('/authors', authorRouter);
app.use('/books', bookRouter);
app.use('/index', indexRouter);

// =========THE FOLLOWING CODE WORKS WITH EXPRESS, WITHOUT EJS ==========
// app.get(/^\/$|\/index(\.html)?$/, (req, res) => {
//   res.sendFile(path.join(__dirname, 'views', 'index.html'))
// });


// app.get(/^\/$|\/about(\.html)?$/, (req, res) => {
//   res.sendFile(path.join(__dirname, 'views', 'about.html'))
// });

// app.get(/^\/$|\/contact(\.html)?$/, (req, res) => {
//   res.sendFile(path.join(__dirname, 'views', 'contact.html'))
//   // console.log(req);
// });

// app.use((req, res) => {
//   res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
// });
// ======== END OF CODE THAT WORKS WITH EXPRESS, WITHOUT EJS

app.use((req, res) => {
  res.status(404).render('404');
});

app.use((err, req, res, next) => {
  console.error(err);
  // We can now specify the `err.statusCode` that exists in our custom error class and if it does not exist it's probably an internal server error
  res.status(err.statusCode || 500).send(err.message);
});


app.listen(PORT,  (error) => {
  if(error){
    throw error;
  }
  console.log(`server running on port ${PORT}`)
});