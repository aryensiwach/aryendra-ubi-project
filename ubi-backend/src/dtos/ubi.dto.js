class UbiDto {
    constructor(payload) {
        
        if (!payload || !payload.action) {
            throw new Error("Invalid Payload: data is missing.");
        }
        
        this.action = payload.action;
        this.details = payload.details || {}; 
    }
}

module.exports = UbiDto;