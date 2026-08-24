const UbiModel = require('../models/ubi.model');

const sendToOpenSearch = async (validDto) => {
    
    const osData = new UbiModel(validDto.action, validDto.details);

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

    return response;
};

module.exports = { sendToOpenSearch };