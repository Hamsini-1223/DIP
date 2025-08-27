import { Logger } from "./logger";

export class EmailLogger implements Logger {
  log(message: string): void {
    console.log(`[EMAIL] Sending alert: ${message}`);
  }
}
