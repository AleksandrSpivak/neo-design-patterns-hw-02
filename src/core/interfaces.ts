export interface ILogger {
  log(message: string): void;
}

export interface INotificationChannel {
  send(recipient: string, message: string): void;
}

export interface INotificationService {
  addChannel(channel: INotificationChannel): void;
  sendNotification(user: IUser, message: string): void;
}

export interface IUser {
  email: string;
  phone: string;
  deviceToken: string;
}
