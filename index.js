import inquirer from "inquirer";
import banner from "./banner.js";
import about from "./commands/about.js";
import showRoadmap from "./commands/roadmap.js";
import selectTech from "./commands/selectech.js";
import dashboard from "./commands/dashboard.js";
import resume from "./Data/resume.js";
import showResume from "./commands/resume.js";

banner();

const currentTech = await selectTech();

await dashboard(currentTech);

const menu = async () => {

    const { option } = await inquirer.prompt([
        {
            type: "select",
            name: "option",
            message: "Choose Option",
            choices: [
                "Career Roadmap",
                "Resume Tips",
                "Interview Questions",
                "Job Resources",
                "Daily Quiz",
                "About",
                "Dashboard",
                "Exit"
            ]
        }
    ]);


    switch (option) {

        case "About":
            about();
            break;

        case "Career Roadmap":
            showRoadmap();
            break;

        case "RESUME":
             showResume();

        case "Exit":
            process.exit();

        default:
            console.log("Coming Soon...");
    }

    menu();
}

menu();