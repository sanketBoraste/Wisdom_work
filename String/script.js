let input = document.getElementById("inputString");
let result = document.getElementById("result");
let buttons = document.querySelectorAll("button[data-action]");

for (let button of buttons) {

    button.addEventListener("click", function () {

        let text = input.value;
        let action = button.dataset.action;

        if (text.trim().length === 0 && action !== "lines") {
            result.textContent = "Please enter some text";
            input.focus();
            return;
        }

        if (action === "vowels") {
            checkVowels(text);
        }
        else if (action === "consonants") {
            checkConsonants(text);
        }
        else if (action === "spaces") {
            countSpaces(text);
        }
        else if (action === "lines") {
            countLines(text);
        }
        else if (action === "lower") {
            result.textContent = text.toLowerCase();
        }
        else if (action === "upper") {
            result.textContent = text.toUpperCase();
        }
        else if (action === "title") {
            titleCase(text);
        }
        else if (action === "palindrome") {
            checkPalindrome(text);
        }
        else if (action === "first-word") {
            firstWord(text);
        }
        else if (action === "replace-spaces") {
            replaceSpaces(text);
        }
        else if (action === "reverse") {
            reverseText(text);
        }
        else if (action === "sort") {
            sortWords(text);
        }

    });
}


// 1. Count vowels
function checkVowels(text) {

    let count = 0;
    let vowels = "aeiou";

    text = text.toLowerCase();

    for (let i = 0; i < text.length; i++) {

        if (vowels.includes(text[i])) {
            count++;
        }

    }

    result.textContent = "Total vowels: " + count;
}


// 2. Count consonants
function checkConsonants(text) {

    let count = 0;
    let vowels = "aeiou";

    text = text.toLowerCase();

    for (let i = 0; i < text.length; i++) {

        let ch = text[i];

        if (ch >= 'a' && ch <= 'z') {

            if (!vowels.includes(ch)) {
                count++;
            }

        }
    }

    result.textContent = "Total consonants: " + count;
}


// 3. Count spaces
function countSpaces(text) {

    let count = 0;

    for (let i = 0; i < text.length; i++) {

        if (text[i] === " ") {
            count++;
        }

    }

    result.textContent = "Total spaces: " + count;
}


// 4. Count new lines
function countLines(text) {

    let count = 0;

    for (let i = 0; i < text.length; i++) {

        if (text[i] === "\n") {
            count++;
        }

    }

    result.textContent = "Total new lines: " + count;
}


// 5. Convert to title case
function titleCase(text) {

    let words = text.toLowerCase().split(" ");
    let answer = [];

    for (let i = 0; i < words.length; i++) {

        let word = words[i];

        if (word.length > 0) {

            word = word[0].toUpperCase() + word.slice(1);

        }

        answer.push(word);
    }

    result.textContent = answer.join(" ");
}


// 6. Check palindrome
function checkPalindrome(text) {

    let original = text.toLowerCase();
    let cleaned = "";

    // Keep only letters and numbers
    for (let i = 0; i < original.length; i++) {

        let ch = original[i];

        if ((ch >= 'a' && ch <= 'z') ||
            (ch >= '0' && ch <= '9')) {

            cleaned += ch;
        }
    }

    if (cleaned.length === 0) {
        result.textContent = "Please enter letters or numbers";
        return;
    }

    let reversed = "";

    for (let i = cleaned.length - 1; i >= 0; i--) {
        reversed += cleaned[i];
    }

    if (cleaned === reversed) {
        result.textContent = "Palindrome";
    }
    else {
        result.textContent = "Not a palindrome";
    }
}


// 7. Extract first word
function firstWord(text) {

    text = text.trim();

    if (text.length === 0) {
        result.textContent = "No word found";
        return;
    }

    let words = text.split(/\s+/);

    result.textContent = words[0];
}


// 8. Replace spaces with hyphens
function replaceSpaces(text) {

    let answer = "";

    for (let i = 0; i < text.length; i++) {

        if (text[i] === " ") {
            answer += "-";
        }
        else {
            answer += text[i];
        }

    }

    result.textContent = answer;
}


// 9. Reverse text
function reverseText(text) {

    let reversed = "";

    for (let i = text.length - 1; i >= 0; i--) {

        reversed += text[i];

    }

    result.textContent = reversed;
}


// 10. Sort words alphabetically
function sortWords(text) {

    text = text.trim();

    if (text.length === 0) {
        result.textContent = "No words to sort";
        return;
    }

    let words = text.split(/\s+/);

    words.sort(function (a, b) {
        return a.toLowerCase().localeCompare(b.toLowerCase());
    });

    result.textContent = words.join(" ");
}