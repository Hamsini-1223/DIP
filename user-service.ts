import { Logger } from "./logger";

export class UserService {
  constructor(private logger: Logger) {}

  saveUser(name: string): void {
    if (!name.trim()) {
      this.logger.log("Error: Name is required");
      return;
    }

    this.logger.log(`User ${name} saved successfully`);
  }

  deleteUser(name: string): void {
    if (!name.trim()) {
      this.logger.log("Error: Name is required");
      return;
    }

    this.logger.log(`User ${name} deleted`);
  }
}
