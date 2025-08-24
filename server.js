import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';


// const router = express.Router();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = process.env.PORT || 8080;

app.use(express.static(path.join(__dirname, '/public')));

app.get(/^\/$|\/index(\.html)?$/, (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'))
});

app.get(/^\/$|\/about(\.html)?$/, (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'))
});

app.get(/^\/$|\/contact(\.html)?$/, (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'))
  // console.log(req);
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, () => console.log(`server running on port ${PORT}`));
console.log(__dirname);