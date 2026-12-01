const obj = {
    name:"Test",
    address:{
        city:"Blore",
        state:"Karnataka",
        location: {
            pincode : 56001
        },
    },
    skills:{
        frontend:["Angular","Javascript"],
        backend:["NodeJS","ExpressJS"]
}
}

function flattenedObj(obj,prefix = "", result={}) {
    for( const [key,value] of Object.entries(obj)) {
        const newKey = prefix ? `${prefix}.${key}`: key;
        if(
            typeof value === "object" &&
            value !== null &&
            !Array.isArray(value) 
        ) {
            flattenedObj(value,newKey,result);
        } else {
            result[newKey] = value;
        }
    }
    return result;
}
console.log(flattenedObj(obj));
