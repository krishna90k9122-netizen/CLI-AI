import resume from "../Data/resume.js";

export default async function showResume(currentTech) {

    console.clear();

    console.log("====================================");
    console.log(`📄 Resume Tips (${currentTech})`);
    console.log("====================================\n");

    const tips = resume[currentTech];

    if (!tips) {
        console.log("Resume tips not found.");
        return;
    }

    tips.forEach((tip, index) => {
        console.log(`${index + 1}. ${tip}`);
    });

}