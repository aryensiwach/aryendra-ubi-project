
const API_URL = import.meta.env.VITE_UBI_ENDPOINT;

export const sendUbiData = async (eventName, payloadData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: eventName, details: payloadData })
    });

    if (!response.ok) {
        throw new Error("Failed to send analytics");
    }
  } catch (error) {
    console.error("Analytics Data Error:", error);
  }
};