import express from 'express';
import { generateText } from '../Controller/aiChat.js';

const aiRouter = express.Router();

// Define your AI-related routes here
aiRouter.post('/chat', generateText);

export default aiRouter;