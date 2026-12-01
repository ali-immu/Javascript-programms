/*
 * SHALLOW COPY
 * A shallow copy creates a new top-level object, but nested objects and arrays
 * still refer to the same memory locations as the original. Changing a nested
 * value affects both the original and the copied object.
 *
 * DEEP COPY
 * A deep copy creates a completely independent copy, including nested objects
 * and arrays. Changing a nested value in the copy does not affect the original.
 */

function shallow_deepcopy() {
    let obj = {
        fname:"Imran",
        lname:"Ali",
        age:36,
        address:{
            village:"Bevinahalli",
            pincode :577219
        }
    };

    let objcopy = {...obj};
    let modifiedobj = obj.fname = "Imran hashmi"
    console.log(obj);
    console.log(objcopy);
    console.log(modifiedobj);
    
    
}
shallow_deepcopy();


// Shallow copy example: object spread copies top-level properties only.
// Nested properties such as "address" are shared by reference.
function shallowCopyExample() {
    const original = {
        name: "Imran",
        address: {
            village: "Bevinahalli",
            pincode: 577219
        }
    };

    const shallowCopy = { ...original };

    shallowCopy.name = "Hashmi"; // Independent top-level property
    shallowCopy.address.pincode = 577220; // Shared nested property

    console.log("Shallow copy - original:", original);
    console.log("Shallow copy - copy:", shallowCopy);
}


// Deep copy example: structuredClone() copies the entire object, including
// nested objects and arrays, without sharing references with the original.
function deepCopyExample() {
    const original = {
        name: "Imran",
        address: {
            village: "Bevinahalli",
            pincode: 577219
        },
        skills: ["JavaScript", "Angular"]
    };

    const deepCopy = structuredClone(original);

    deepCopy.address.pincode = 577220;
    deepCopy.name = "Hashmi miyan";
    deepCopy.skills.push("Node.js");

    console.log("Deep copy - original:", original);
    console.log("Deep copy - copy:", deepCopy);
}

shallowCopyExample();
deepCopyExample();

(async () => {
    try {
        const apiUrl = "https://jsonplaceholder.typicode.com/posts";
        const response = await fetch(apiUrl);

        if (!response.ok) {
            console.log("Error fetching data");
            return;
        }

        const data = await response.json();
        console.log(data);
    } catch (err) {
        console.log(err);
    }
})();