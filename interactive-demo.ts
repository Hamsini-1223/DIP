import * as readline from "readline";
import { UserService } from "./user-service";
import { ConsoleLogger } from "./console-logger";
import { FileLogger } from "./file-logger";
import { EmailLogger } from "./email-logger";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function displayLoggers(): void {
  console.log("\n=== Available Loggers ===");
  console.log("1. Console Logger - Logs to terminal");
  console.log("2. File Logger - Logs to file");
  console.log("3. Email Logger - Sends email alerts");
}

function displayActions(): void {
  console.log("\n=== Available Actions ===");
  console.log("1. Save user");
  console.log("2. Delete user");
}

async function performAction(): Promise<void> {
  displayLoggers();

  const loggerChoice = await askQuestion("\nChoose logger (1-3): ");

  let logger;
  let loggerName;

  switch (loggerChoice) {
    case "1":
      logger = new ConsoleLogger();
      loggerName = "Console Logger";
      break;
    case "2":
      logger = new FileLogger();
      loggerName = "File Logger";
      break;
    case "3":
      logger = new EmailLogger();
      loggerName = "Email Logger";
      break;
    default:
      console.log("Invalid choice!");
      return;
  }

  console.log(`\nSelected: ${loggerName}`);

  displayActions();

  const actionChoice = await askQuestion("\nChoose action (1-2): ");
  const userName = await askQuestion("Enter user name: ");

  console.log("\n" + "=".repeat(50));

  const userService = new UserService(logger);

  switch (actionChoice) {
    case "1":
      userService.saveUser(userName);
      break;
    case "2":
      userService.deleteUser(userName);
      break;
    default:
      console.log("Invalid action!");
      return;
  }

  console.log("=".repeat(50));
}

async function showDIPExplanation(): void {
  console.log("\n" + "=".repeat(60));
  console.log("DEPENDENCY INVERSION PRINCIPLE (DIP) EXPLANATION");
  console.log("=".repeat(60));
  console.log(
    "\nDIP Rule: 'High-level modules should not depend on low-level modules.'"
  );
  console.log("Both should depend on abstractions.");

  console.log("\n✓ What we did RIGHT:");
  console.log("- UserService depends on Logger interface");
  console.log(
    "- ConsoleLogger, FileLogger, EmailLogger implement Logger interface"
  );
  console.log("- Same UserService works with any logger");
  console.log("- Easy to add new logger types");

  console.log("\n✗ What would be WRONG:");
  console.log("- UserService using console.log() directly");
  console.log("- UserService importing specific logger classes");
  console.log("- Having if/else for different logger types");

  console.log("\n🎯 Benefits you just saw:");
  console.log("- Same service works with different loggers");
  console.log("- Easy to switch logging methods");
  console.log("- Business logic separated from logging details");
  console.log("- Easy to test with mock loggers");
}

async function main(): void {
  console.log("=".repeat(60));
  console.log("INTERACTIVE DIP DEMONSTRATION");
  console.log("=".repeat(60));
  console.log("\nYou'll perform user actions with different loggers!");

  while (true) {
    console.log("\n--- Main Menu ---");
    console.log("1. Perform user action");
    console.log("2. Explain DIP");
    console.log("3. Exit");

    const choice = await askQuestion("\nChoose option (1-3): ");

    switch (choice) {
      case "1":
        await performAction();
        break;

      case "2":
        await showDIPExplanation();
        break;

      case "3":
        console.log("\nThanks for learning about DIP!");
        rl.close();
        return;

      default:
        console.log("Invalid choice! Please enter 1, 2, or 3.");
    }
  }
}

main().catch(console.error);
