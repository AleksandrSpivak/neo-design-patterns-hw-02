"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const User_1 = require("./models/User");
const Logger_1 = require("./services/Logger");
const NotificationService_1 = require("./services/NotificationService");
const EmailNotification_1 = require("./services/EmailNotification");
const SMSNotification_1 = require("./services/SMSNotification");
const PushNotification_1 = require("./services/PushNotification");
// Створення залежностей
const logger = new Logger_1.Logger();
// Створення каналів повідомлень
const emailChannel = new EmailNotification_1.EmailNotification(logger);
const smsChannel = new SMSNotification_1.SMSNotification(logger);
const pushChannel = new PushNotification_1.PushNotification(logger);
// Налаштування сервісу повідомлень
const notificationService = new NotificationService_1.NotificationService();
notificationService.addChannel(emailChannel);
notificationService.addChannel(smsChannel);
notificationService.addChannel(pushChannel);
// Створення користувача
const user = new User_1.User("user@example.com", "+1234567890", "device-token-123");
// Надсилання повідомлення
notificationService.sendNotification(user, "Ваш платіж оброблено успішно!");
