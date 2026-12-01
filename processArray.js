const numbers = [10, 20, 30];

async function processArray() {
    for (const num of numbers) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(num * 2);
    }
    console.log('Done');
}

processArray();