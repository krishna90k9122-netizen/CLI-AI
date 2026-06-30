import figlet from "figlet";
import chalk from "chalk";

export default function banner() {
  console.clear();

  console.log(
    chalk.cyan(
      figlet.textSync("CareerForge", {
        horizontalLayout: "default",
      })
    )
  );

  console.log(chalk.yellow("🚀 AI Career Assistant CLI\n"));
}