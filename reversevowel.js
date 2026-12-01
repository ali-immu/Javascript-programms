function reverseVowels(str) {
    const vowels = 'aeiouAEIOU';
    let arr = str.split('');
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        if (vowels.includes(arr[left])) {
            if (vowels.includes(arr[right])) {
                [arr[left], arr[right]] = [arr[right], arr[left]];
                left++;
                right--;
            } else {
                right--;
            }
        } else {
            left++;
        }
    }
    return arr.join('');
}
console.log(reverseVowels("hello")); // returns "holle"
console.log(reverseVowels("BCDFGHJKLMNPQRST")); // returns "leotcede"


function reverse(str) {
    let vowels = str.match(/[aeiou]/gi);
     let actualreverse = str.replace(/[aeiou]/gi, () => vowels.pop());
    console.log(actualreverse);
}
reverse("hello"); // returns "holle"
console.log(reverse("hello")); // returns "holle"
console.log(reverse("leetcode")); // returns "leotcede"