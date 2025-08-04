"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SMSNotification = void 0;
class SMSNotification {
    constructor(logger) {
        this.logger = logger;
    }
    send(recipient, message) {
        this.logger.log(`Sending SMS to ${recipient}`);
        console.log(`SMS sent to ${recipient}: ${message}`);
    }
}
exports.SMSNotification = SMSNotification;
