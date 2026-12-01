const map = new Map();
const keyA = { id: 1 };
const keyB = { id: 1 };

map.set(keyA, 'Swiggy');
map.set(keyB, 'Zomato');
map.set({ id: 1 }, 'Amazon');

console.log(map.size);
console.log(map.get(keyA));
console.log(map.get({ id: 1 }));

// 3 Swiggy Undefined