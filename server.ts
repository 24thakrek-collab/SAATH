import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // AI Wellness Chat API
  app.post('/api/wellness-chat', async (req, res) => {
    try {
      const { message, history, currentMood } = req.body;

      if (!ai) {
        // Fallback response if API key is not configured
        return res.json({
          reply: `I hear you, and thank you for sharing that with me. Since you mentioned feeling ${currentMood || 'a bit overwhelmed'}, remember that taking deep breaths and stepping away for a short walk can help. SAATH is here for you—would you like to connect with a verified campus counsellor or check out our grounding exercises?`,
          suggestions: ['Talk to campus counsellor', 'Try 2-min breathing exercise', 'Log in private diary']
        });
      }

      const systemInstruction = `You are SAATH AI, a compassionate, empathetic student wellness companion for hostel students. You help students deal with stress, homesickness, academic pressure, and loneliness. 
      IMPORTANT GUIDELINES:
      - Be warm, non-judgmental, and supportive.
      - Never diagnose mental health conditions, prescribe medication, or pretend to be a licensed psychiatrist.
      - If the user expresses severe distress, self-harm, or immediate danger, gently encourage them to use the emergency SOS button and reach out to the 24/7 campus counsellor or warden immediately.
      - Keep responses concise, warm, and actionable (2-4 paragraphs max).
      - Provide 2-3 short clickable follow-up suggestions as a JSON array in your response format or clearly structured.`;

      const chatHistory = (history || []).map((msg: { sender: string; text: string }) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction,
          temperature: 0.7,
        },
        history: chatHistory
      });

      const prompt = `Current user mood: ${currentMood || 'neutral'}. User message: ${message}`;
      const result = await chat.sendMessage({ message: prompt });
      const replyText = result.text || "I'm here for you.";

      // Generate helpful suggestions based on context
      res.json({
        reply: replyText,
        suggestions: [
          'Book a session with Counsellor',
          'Record in Private Diary',
          'Explore Support Circle'
        ]
      });

    } catch (error: any) {
      console.error('Gemini Chat Error:', error);
      res.status(500).json({
        reply: "I'm having a brief moment of disconnection, but I'm still here for you. Remember your feelings are valid. Would you like to reach out to our human support team?",
        suggestions: ['Contact Campus Counsellor', 'Report via SafeSpace', 'Take a breather']
      });
    }
  });

  // Mood Analysis & Emotional Distance Alert API
  app.post('/api/analyze-mood', async (req, res) => {
    try {
      const { moods } = req.body; // Array of recent mood entries

      if (!ai || !moods || moods.length === 0) {
        return res.json({
          analysis: "Your mood has been fluctuating this week. Remember to stay hydrated and take regular breaks from studies.",
          alert: false,
          suggestion: "Take a short walk in the hostel garden."
        });
      }

      const prompt = `Analyze the following recent student mood entries and notes: ${JSON.stringify(moods)}. 
      Provide a compassionate analysis (2 sentences), determine if there is an "emotional distance alert" (true if user has felt sad, stressed, lonely, or anxious for 3+ consecutive entries), and give 1 comforting suggestion. 
      Return JSON with keys: analysis (string), alert (boolean), suggestion (string).`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const data = JSON.parse(response.text || '{}');
      res.json(data);
    } catch (error) {
      console.error('Mood Analysis Error:', error);
      res.json({
        analysis: "We noticed you've had a few challenging days. It's completely normal during exam and semester periods.",
        alert: false,
        suggestion: "Consider talking to a friend or trusted mentor."
      });
    }
  });

  // SafeSpace Incident Classification & Priority Assessment
  app.post('/api/classify-incident', async (req, res) => {
    try {
      const { title, description, category } = req.body;

      if (!ai) {
        return res.json({
          severity: category === 'Ragging' || category === 'Threats' ? 'High' : 'Medium',
          recommendedAction: 'Forward to Warden and Anti-Ragging Committee immediately with confidential flag.',
          routingDepartment: 'Hostel Administration & Discipline Committee'
        });
      }

      const prompt = `Classify the following SafeSpace hostel incident report:
      Category: ${category}
      Title: ${title}
      Description: ${description}

      Assess severity ('Low', 'Medium', 'High', 'Urgent'), recommended action (1 sentence), and routing department.
      Return JSON with keys: severity, recommendedAction, routingDepartment.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const data = JSON.parse(response.text || '{}');
      res.json(data);
    } catch (error) {
      console.error('Incident Classification Error:', error);
      res.json({
        severity: 'Medium',
        recommendedAction: 'Assigned to hostel warden for confidential review.',
        routingDepartment: 'Warden Office'
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`SAATH server running on http://localhost:${port}`);
  });
}

startServer();
