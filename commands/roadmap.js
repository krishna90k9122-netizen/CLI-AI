import roadmap from "../Data/roadmap.js";

export default async function showRoadmap(currentTech) {
    console.clear();

    console.log("====================================");
    console.log(`🚀 ${currentTech} Roadmap`);
    console.log("====================================\n");

    const topics = roadmap[currentTech];

    if (!topics) {
        console.log("Roadmap not found!");
        return;
    }

    topics.forEach((item, index) => {
        console.log(`${index + 1}. ${item}`);
    });
}