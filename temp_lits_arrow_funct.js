// TODO: Create a multiline string using template literals
const welcomeMessage = `
  Welcome to JavaScript Part 2!
  Today we are practicing:
  - Template literals
  - Arrow functions
`;

console.log("--- Multiline String ---");
console.log(welcomeMessage);

// TODO: Create a function that uses template literals for HTML generation
const createUserCard = (user) => {
  return `
    <div class="user-card">
      <h3>${user.name}</h3>
      <p>Role: ${user.role}</p>
      <p>Status: ${user.active ? "Active" : "Inactive"}</p>
    </div>
  `.trim();
};

const sampleUser = { name: "Basheer", role: "Front-End Trainee", active: true };
console.log("--- HTML Template Literal ---");
console.log(createUserCard(sampleUser));

// TODO: Convert regular functions to arrow functions

// Regular function 1:
// function multiply(a, b) {
//   return a * b;
// }
const multiply = (a, b) => a * b;

// Regular function 2:
// function greetPerson(name) {
//   return "Hello, " + name + "!";
// }
const greetPerson = (name) => `Hello, ${name}!`;

// Regular function 3:
// function isEven(num) {
//   if (num % 2 === 0) {
//     return true;
//   }
//   return false;
// }
const isEven = (num) => num % 2 === 0;

console.log("--- Converted Arrow Functions ---");
console.log("Multiply (4 * 5):", multiply(4, 5));
console.log("Greet:", greetPerson("Basheer"));
console.log("Is 8 even?:", isEven(8));

// TODO: Use arrow functions with array methods
const scores = [45, 72, 88, 94, 61, 53];

// .map() to add a 5-point bonus
const boostedScores = scores.map((score) => score + 5);

// .filter() to keep passing scores (60 and above)
const passingScores = scores.filter((score) => score >= 60);

// .reduce() to calculate the total score
const totalScore = scores.reduce((acc, score) => acc + score, 0);

// .forEach() to log each score with a label
console.log("--- Array Methods with Arrow Functions ---");
scores.forEach((score, index) => {
  console.log(`Attempt ${index + 1}: ${score}`);
});

console.log("Boosted scores (+5):", boostedScores);
console.log("Passing scores (>= 60):", passingScores);
console.log("Total score:", totalScore);