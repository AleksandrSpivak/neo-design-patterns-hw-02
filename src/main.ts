import { User } from "./models/User";
import { Logger } from "./services/Logger";
import { NotificationService } from "./services/NotificationService";
import { EmailNotification } from "./services/EmailNotification";
import { SMSNotification } from "./services/SMSNotification";
import { PushNotification } from "./services/PushNotification";

// Створення залежностей
const logger = new Logger();

// Створення каналів повідомлень
const emailChannel = new EmailNotification(logger);
const smsChannel = new SMSNotification(logger);
const pushChannel = new PushNotification(logger);

// Налаштування сервісу повідомлень
const notificationService = new NotificationService();
notificationService.addChannel(emailChannel);
notificationService.addChannel(smsChannel);
notificationService.addChannel(pushChannel);

// Створення користувача
const user = new User(
  "user@example.com",
  "+1234567890",
  "device-token-123"
);

// Надсилання повідомлення
notificationService.sendNotification(user, "Ваш платіж оброблено успішно!");
