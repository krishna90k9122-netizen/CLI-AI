import inquire from "inquirer";
import roadmap from "../Data/roadmap.js";

export default async function selectTech() {
    const {tech} = await inquire.prompt([
        {
            
            type: "select", 
            name: "tech",
            message: "Select a Technology",
            choices: Object.keys(roadmap)

        }
    ]);


    return tech;


    }
