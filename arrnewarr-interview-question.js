function arrnewarr() {
    const arr = [1,2,3];
    const newArr = arr.map(n => n * 2).filter(n => n > 2);
    console.log(newArr); // Output: [4, 6]
    console.log(arr); // Output: [1, 2, 3]
    // return newArr;

    const user = { name: 'Abhishek' };

for (const key in user) {
  console.log(key);
//   console.log(user.name);
  
}

for( const value in user) {
    console.log(value);
    
}
}
arrnewarr();