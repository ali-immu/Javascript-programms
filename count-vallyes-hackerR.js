function countValleys(path) {
    let valleyCount = 0;
    let altitude = 0;

    for(let i = 0; i < path.length; i++) {
        const currentStep = path[i];
        if(currentStep === 'U') {
            if(altitude === -1) {
                valleyCount++;
            }
            altitude++;
        } else if(currentStep === "D") {
            altitude--;
        }
    }
    return valleyCount;
}

function displayPathGraph(path) {
    const graph = path.replace(/U/g, '/').replace(/D/g, '\\');
    console.log(`Sea level (0): ${'-'.repeat(path.length)}`);
    console.log(`Path:          ${graph}`);
}

const path1 = "DDUUUUDDUUDDDDDUUUU";
displayPathGraph(path1);
console.log(`Valleys: ${countValleys(path1)}`);
