"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PushNotification = void 0;
class PushNotification {
    constructor(logger) {
        this.logger = logger;
    }
    send(recipient, message) {
        this.logger.log(`Sending PUSH to ${recipient}`);
        console.log(`Push sent to ${recipient}: ${message}`);
    }
}
exports.PushNotification = PushNotification;
