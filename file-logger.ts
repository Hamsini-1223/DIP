import { Logger } from "./logger";

export class FileLogger implements Logger {
  log(message: string): void {
    console.log(`[FILE] Writing to log.txt: ${message}`);
  }
}
