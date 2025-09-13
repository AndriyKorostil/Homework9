function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }
}

// приклад
logItems(['Mango', 'Poly', 'Ajax']);
// 1 - Mango
// 2 - Poly
// 3 - Ajax

function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(' ');
  return words.length * pricePerWord;
}

// приклад
console.log(calculateEngravingPrice('JavaScript is in my blood', 10)); // 40
console.log(calculateEngravingPrice('JavaScript', 20)); // 20

function findLongestWord(string) {
  const words = string.split(' ');
  let longestWord = words[0];

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}

// приклад
console.log(findLongestWord('The quick brown fox jumped over the lazy dog')); // jumped

function formatString(string) {
  if (string.length <= 40) {
    return string;
  }
  return string.slice(0, 40) + '...';
}

// приклад
console.log(formatString('Curabitur ligula sapien, tincidunt non.'));
// поверне оригінал

console.log(formatString('Vestibulum facilisis, purus nec pulvinar iaculis, ligula mi congue nunc, vitae euismod ligula urna in dolor.'));
// поверне скорочений рядок

function checkForSpam(message) {
  const normalized = message.toLowerCase();
  return normalized.includes('spam') || normalized.includes('sale');
}

// приклад
console.log(checkForSpam('Get best SALE offers now!')); // true
console.log(checkForSpam('JavaScript weekly newsletter')); // false
console.log(checkForSpam('SPAM detected')); // true

let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt('Введіть число (або Cancel для виходу)');
  
  if (input === null) {
    break;
  }
  
  if (isNaN(input)) {
    alert('Було введено не число, попробуйте ще раз');
    continue;
  }
  
  numbers.push(Number(input));
}

for (const num of numbers) {
  total += num;
}

if (numbers.length > 0) {
  console.log(`Загальна сума чисел дорівнює ${total}`);
}

const logins = ['Ajax', 'Poly', 'Mango'];

function isLoginValid(login) {
  return login.length >= 4 && login.length <= 16;
}

function isLoginUnique(allLogins, login) {
  return !allLogins.includes(login);
}

function addLogin(allLogins, login) {
  if (!isLoginValid(login)) {
    return 'Помилка! Логін повинен бути від 4 до 16 символів';
  }
  if (!isLoginUnique(allLogins, login)) {
    return 'Такий логін уже використовується!';
  }
  allLogins.push(login);
  return 'Логін успішно доданий!';
}

// приклади
console.log(addLogin(logins, 'Ajax'));   // Такий логін уже використовується!
console.log(addLogin(logins, 'Ki'));     // Помилка! Логін повинен бути від 4 до 16 символів
console.log(addLogin(logins, 'Zodiar')); // Логін успішно доданий!