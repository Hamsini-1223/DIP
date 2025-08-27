import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

class BadUserService {
  saveUser(name: string): void {
    if (!name.trim()) {
      console.log("Error: Name is required");
      return;
    }

    console.log(`User ${name} saved successfully`);
  }

  deleteUser(name: string): void {
    if (!name.trim()) {
      console.log("Error: Name is required");
      return;
    }

    console.log(`User ${name} deleted`);
  }
}

function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function badDemo(): Promise<void> {
  console.log("=".repeat(60));
  console.log("BAD EXAMPLE - DIP VIOLATION");
  console.log("=".repeat(60));
  console.log("\nThis shows what happens when you violate DIP...");

  const badService = new BadUserService();

  console.log("\n--- Actions Available ---");
  console.log("1. Save user");
  console.log("2. Delete user");

  const actionChoice = await askQuestion("\nChoose action (1-2): ");
  const userName = await askQuestion("Enter user name: ");

  console.log("\n" + "=".repeat(40));

  switch (actionChoice) {
    case "1":
      badService.saveUser(userName);
      break;
    case "2":
      badService.deleteUser(userName);
      break;
  }

  console.log("\n🚨 DIP VIOLATION PROBLEMS:");
  console.log("- UserService always logs to console only");
  console.log("- Cannot change logging method");
  console.log("- Hard to test without seeing console output");
  console.log("- Business logic mixed with logging details");
  console.log("- Adding file logging requires changing UserService");

  console.log("\n💡 With DIP, UserService works with any logger!");
  console.log("=".repeat(40));

  rl.close();
}

badDemo().catch(console.error);
