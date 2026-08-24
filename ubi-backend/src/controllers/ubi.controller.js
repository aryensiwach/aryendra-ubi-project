const UbiDto = require('../dtos/ubi.dto');
const ubiService = require('../services/ubi.service');

const trackAnalytics = async (req, res) => {
  try {
    const trackingPayload = req.body;
    console.log(`Front end Data ->`, trackingPayload);

    
    const validData = new UbiDto(trackingPayload);
    
    await ubiService.sendToOpenSearch(validData);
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
};

module.exports = { trackAnalytics };