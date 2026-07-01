import inquirer from "inquirer";
import showRoadmap from "./roadmap.js";
import about from "./about.js";
import showResume from "./resume.js";

export default async function dashboard(currentTech) {

    while (true) {

        console.clear();

        console.log("====================================");
        console.log(`🚀 ${currentTech} Dashboard`);
        console.log("====================================\n");

        const { option } = await inquirer.prompt([
            {
                type: "select",
                name: "option",
                message: "Choose Option",
                choices: [
                    "📚 Roadmap",
                    "📄 Resume Tips",
                    "💼 Interview Questions",
                    "🎯 Daily Quiz",
                    "🚀 Projects",
                    "🌐 Job Resources",
                    "ℹ️ About",
                    "❌ Exit"
                ]
            }
        ]);

        switch (option) {

            case "📚 Roadmap":
                await showRoadmap(currentTech);
                break;


            case "📄 Resume Tips":
                await showResume(currentTech);
                break;
   

            case "💼 Interview Questions":
                console.log("\nInterview Questions Coming Soon...");
                break;

            case "🎯 Daily Quiz":
                console.log("\nDaily Quiz Coming Soon...");
                break;

            case "🚀 Projects":
                console.log("\nProjects Coming Soon...");
                break;

            case "🌐 Job Resources":
                console.log("\nJob Resources Coming Soon...");
                break;

            case "ℹ️ About":
                about();
                break;

            case "❌ Exit":
                process.exit();
        }

        await inquirer.prompt([
            {
                type: "input",
                name: "continue",
                message: "\nPress Enter to continue..."
            }
        ]);
    }
}