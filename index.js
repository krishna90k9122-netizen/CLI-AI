import inquirer from "inquirer";
import banner from "./banner.js";
import about from "./commands/about.js";

banner();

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
                "Exit"
            ]
        }
    ]);

    switch(option){

        case "About":
            about();
            break;

        case "Exit":
            process.exit();

        default:
            console.log("Coming Soon...");
    }

    menu();
}

menu();