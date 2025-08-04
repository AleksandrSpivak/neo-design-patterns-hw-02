import { INotificationService, INotificationChannel, IUser } from "../core/interfaces";
import { EmailNotification } from "./EmailNotification";
import { SMSNotification } from "./SMSNotification";
import { PushNotification } from "./PushNotification";

export class NotificationService implements INotificationService {
  private channels: INotificationChannel[] = [];

  addChannel(channel: INotificationChannel): void {
    this.channels.push(channel);
  }

  sendNotification(user: IUser, message: string): void {
    this.channels.forEach(channel => {
      if (channel instanceof EmailNotification) {
        channel.send(user.email, message);
      } else if (channel instanceof SMSNotification) {
        channel.send(user.phone, message);
      } else if (channel instanceof PushNotification) {
        channel.send(user.deviceToken, message);
      }
    });
  }
}
