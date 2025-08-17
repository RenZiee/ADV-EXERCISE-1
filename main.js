let words = ["apple", "banana", "grape"];
let transformedWords = [];

for (let word of words) {
    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
    }
    transformedWords.push(reversed.toUpperCase());
}

console.log(transformedWords); 
let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let filtered = [];

for (let num of numbers) {
    if (num > 20 && num % 2 === 0) {
        filtered.push(num);
    }
}

console.log(`Found ${filtered.length} numbers: [${filtered.join(", ")}]`);

