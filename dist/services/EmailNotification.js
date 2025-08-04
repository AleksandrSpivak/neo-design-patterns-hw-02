"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailNotification = void 0;
class EmailNotification {
    constructor(logger) {
        this.logger = logger;
    }
    send(recipient, message) {
        this.logger.log(`Sending EMAIL to ${recipient}`);
        console.log(`Email sent to ${recipient}: ${message}`);
    }
}
exports.EmailNotification = EmailNotification;
