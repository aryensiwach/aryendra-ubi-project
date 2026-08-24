class UbiModel {
    constructor(action, details) {
        
        this.timestamp = new Date().toISOString();
        this.action_name = action;
        this.details = details;
    }
}

module.exports = UbiModel;