require('dotenv').config(); // ← تحميل متغيرات البيئة من .env

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Configuration, OpenAIApi } = require('openai');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// استخدام المفتاح من .env
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY
});
const openai = new OpenAIApi(configuration);

app.post('/api/ai-analysis', async (req, res) => {
  const { symbol } = req.body;

  try {
    const prompt = `قم بعمل تحليل فني مختصر باللغة العربية لرمز السوق ${symbol} باستخدام أسلوب خبير تداول.`;

    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 400
    });

    const message = response.data.choices[0].message.content;
    res.json({ message });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'حدث خطأ أثناء تحليل السوق.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});