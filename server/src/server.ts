import dotenv from 'dotenv';
import app, { prisma } from './app';

dotenv.config();

const port = Number(process.env.PORT || 5000);

async function startServer() {
  try {
    await prisma.$connect();
    app.listen(port, () => {
      console.log(`Temple API running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();