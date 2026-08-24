// Vite me .env padhne ka tareeka import.meta.env hota hai
const API_BASE_URL = import.meta.env.VITE_API_URL;

export const sendUbiData = async (eventName, payloadData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/ubi`, {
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