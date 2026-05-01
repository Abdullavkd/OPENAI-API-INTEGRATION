import axios from 'axios';
import https from 'https';

export const generateText = async (req, res) => {
    try {
        const { message } = req.body;
        const key = process.env.HF_API_KEY?.trim();

        // 1. Create a "Clean" HTTPS Agent
        const agent = new https.Agent({
            rejectUnauthorized: true
        });

        // 2. Clear out any global proxy variables for this specific execution
        const config = {
            method: 'post',
            url: 'https://api-inference.huggingface.co/models/openai-community/gpt2',
            headers: {
                'Authorization': `Bearer ${key}`,
                'Content-Type': 'application/json',
            },
            data: { inputs: message },
            params: { wait_for_model: true },
            httpsAgent: agent, 
            proxy: false, // Disables Axios internal proxy
        };

        const response = await axios(config);

        res.status(200).json({ success: true, data: response.data });

    } catch (error) {
        // If we still get HTML, we catch it here manually
        const errorData = error.response?.data;
        if (typeof errorData === 'string' && errorData.includes('<!DOCTYPE')) {
            return res.status(500).json({ 
                error: "Network Loopback Error", 
                message: "Your server is still fetching itself. Try restarting your computer to clear stuck environment proxies." 
            });
        }

        res.status(error.response?.status || 500).json({ 
            error: "Hugging Face Error", 
            detail: errorData || error.message 
        });
    }
};