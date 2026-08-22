const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/ubi', async (req, res) => {
  try {
    const trackingPayload = req.body;

    console.log(`Front end Data ->`, trackingPayload);

    const osData = {
      timestamp: new Date().toISOString(),
      action_name: trackingPayload.action,
      details: trackingPayload.details
    };

    const databaseUrl = process.env.OPENSEARCH_URL;

    if (!databaseUrl) {
      console.warn("[Warning] OPENSEARCH_URL is not defined in the environment variables.");
    }

    const response = await fetch(`${databaseUrl}/ubi_logs/_doc`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(osData)
    });

    if (!response.ok) {
      throw new Error(`OpenSearch indexing failed with status: ${response.status}`);
    }

    return res.status(200).json({ 
        success: true, 
        message: "Analytics data tracked successfully" 
    });

  } catch (error) {
    console.error("[Tracking Error]", error.message);
    
    return res.status(500).json({ 
        success: false, 
        error: "Failed to process analytics data" 
    });
  }
});

const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});