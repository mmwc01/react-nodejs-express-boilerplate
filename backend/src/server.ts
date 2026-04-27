import express, {Request, Response} from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// Serve frontend static files if the build exists
const frontendBuildPath = path.join(__dirname, '../../frontend/dist');
if (fs.existsSync(frontendBuildPath)) {
  app.use(express.static(frontendBuildPath));
}

// GET endpoint - returns a simple greeting message
app.get('/api', (req: Request, res: Response) => {
  res.send({message: 'Hello, World!'});
});

// POST endpoint - accepts a name and returns personalized greeting
app.post('/api', (req: Request, res: Response) => {
    const { name } = req.body;
    res.send({message: `Hello, ${name}!`});
});

// Catch-all: serve frontend for any non-API route
if (fs.existsSync(frontendBuildPath)) {
  app.get('/{*path}', (req: Request, res: Response) => {
    res.sendFile(path.join(frontendBuildPath, 'index.html'));
  });
}

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
