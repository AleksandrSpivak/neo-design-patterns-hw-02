import { INotificationChannel, ILogger } from "../core/interfaces";

export class PushNotification implements INotificationChannel {
  constructor(private logger: ILogger) {}

  send(recipient: string, message: string): void {
    this.logger.log(`Sending PUSH to ${recipient}`);
    console.log(`Push sent to ${recipient}: ${message}`);
  }
}
