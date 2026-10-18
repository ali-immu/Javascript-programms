function utopianTreeTable(maxPeriod) {
    let height = 1;
    
    console.log("Period  Height");
    console.log("--------------");
    
    // Period 0
    console.log("0       " + height);
    
    for (let i = 1; i <= maxPeriod; i++) {
        // Odd cycle (Spring): double the height
        if (i % 2 !== 0) {
            height *= 2;
        } 
        // Even cycle (Summer): add 1 to the height
        else {
            height += 1;
        }
        
        // Print each period and height
        console.log(i + "       " + height);
    }
}

// Run the function up to period 5
utopianTreeTable(5);