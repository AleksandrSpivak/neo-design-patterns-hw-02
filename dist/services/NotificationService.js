"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const EmailNotification_1 = require("./EmailNotification");
const SMSNotification_1 = require("./SMSNotification");
const PushNotification_1 = require("./PushNotification");
class NotificationService {
    constructor() {
        this.channels = [];
    }
    addChannel(channel) {
        this.channels.push(channel);
    }
    sendNotification(user, message) {
        this.channels.forEach(channel => {
            if (channel instanceof EmailNotification_1.EmailNotification) {
                channel.send(user.email, message);
            }
            else if (channel instanceof SMSNotification_1.SMSNotification) {
                channel.send(user.phone, message);
            }
            else if (channel instanceof PushNotification_1.PushNotification) {
                channel.send(user.deviceToken, message);
            }
        });
    }
}
exports.NotificationService = NotificationService;
