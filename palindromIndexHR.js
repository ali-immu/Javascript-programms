function palindromeIndex(s) {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        if (s[left] !== s[right]) {
            // Mismatch found. Let's check which character to remove.
            // Option 1: Try removing the left character
            if (isPalindrome(s, left + 1, right)) {
                return left;
            }
            // Option 2: Try removing the right character
            if (isPalindrome(s, left, right - 1)) {
                return right;
            }
            // If neither works, it cannot be made a palindrome by removing one character
            return -1;
        }
        left++;
        right--;
    }

    // Already a palindrome
    return -1;
}

// Helper function to check if a substring is a palindrome
function isPalindrome(s, left, right) {
    while (left < right) {
        if (s[left] !== s[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

// Example usage:
console.log(palindromeIndex("aaab")); // Output: 3 (removing 'b' leaves "aaa")
console.log(palindromeIndex("baa"));  // Output: 0 (removing 'b' leaves "aa")
console.log(palindromeIndex("aaa"));  // Output: -1 (already a palindrome)