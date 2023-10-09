<div align="center">
  <img height="60" src="https://edurev.gumlet.io/AllImages/original/ApplicationImages/CourseImages/944e5d47-8c55-4a89-91e5-22ab5f2798fc_CI.png">
  <h1>MCQ TEST</h1>
</div>

###### 1. Write the correct answer from the following options and give an explanation (2-5 lines).

let greeting;
greetign = {};
console.log(greetign);

- A: {}
- B: ReferenceError: greetign is not defined
- C: undefined

<details><summary><b>Answer</b></summary>
<p>

#### Answer: B: ReferenceError: greetign is not defined

<i>In the code snippet provided, here have a typo in the variable name. declared greeting but then tried to assign an empty object to greetign. Since greetign is not defined anywhere, it results in a ReferenceError. JavaScript is case-sensitive, so greeting and greetign are treated as different variables.</i>

</p>
</details>

###### 2. Write the correct answer from the following options and give an explanation (2-5 lines).

function sum(a, b) {
  return a + b;
}

sum(1, "2");

- A: NaN
- B: TypeError
- C: "12"
- D: 3

<details><summary><b>Answer</b></summary>
<p>

#### Answer: C: "12"

<i>In JavaScript, when you use the + operator to add values, it performs both numeric addition and string concatenation. In the sum function, a is a number (1), and b is a string ("2"). When you add them using a + b, JavaScript converts the number to a string and performs string concatenation, resulting in "12". The result is a string because one of the operands is a string.</i>

</p>
</details>

###### 3. Write the correct answer from the following options and give an explanation (2-5 lines).

const food = ["🍕", "🍫", "🥑", "🍔"];
const info = { favoriteFood: food[0] };

info.favoriteFood = "🍝";

console.log(food);

- A:['🍕', '🍫', '🥑', '🍔']`
- B:['🍝', '🍫', '🥑', '🍔']`
- C['🍝', '🍕', '🍫', '🥑', '🍔']]`
- D: ReferenceError

<details><summary><b>Answer</b></summary>
<p>

#### Answer: ['🍕', '🍫', '🥑', '🍔']']`

<i>In the code snippet, you first create an array food with four emoji elements. Then, you create an object info with a property favoriteFood that references the first element of the food array, which is "🍕".

Afterward, you update the info.favoriteFood property to "🍝". This change only affects the info object and does not modify the original food array.

So, when you log the food array using console.log(food), it remains unchanged, and the output is A, which is the original food array: ['🍕', '🍫', '🥑', '🍔'].</i>

</p>
</details>

###### 4. Write the correct answer from the following options and give an explanation (2-5 lines).

function sayHi(name) {
  return `Hi there, ${name}`;
}

console.log(sayHi());

- A: Hi there,
- B: Hi there, undefined
- C: Hi there, null
- D: ReferenceError

<details><summary><b>Answer</b></summary>
<p>

#### Answer: B: Hi there, undefined

<i>In the sayHi function, you have a parameter name that is used to create the greeting message. However, when you call sayHi() without passing any arguments, the name parameter inside the function does not receive a value. In JavaScript, when you concatenate a string with an undefined variable, it results in the string "undefined" being added to the message.

So, sayHi() without an argument would produce the output "Hi there, undefined," as seen in option B.</i>

</p>
</details>

###### 5. Write the correct answer from the following options and give an explanation (2-5 lines).

let count = 0;
const nums = [0, 1, 2, 3];

nums.forEach((num) => {
  if (num) count += 1;
});

console.log(count);

- A: 1
- B: 2
- C: 3
- D: 4

<details><summary><b>Answer</b></summary>
<p>

#### Answer: C: 3

<i>In this code snippet, you have an array nums containing four elements: [0, 1, 2, 3]. You then use the forEach method to iterate over each element of the nums array. Inside the callback function, you have a conditional statement if (num) that checks if the current element num is truthy (not equal to 0).

Here's the breakdown of the iteration:

For num = 0, the condition if (num) evaluates to false, so count remains 0.
For num = 1, if (num) evaluates to true, so count increments by 1, becoming 1.
For num = 2 and num = 3, the condition if (num) also evaluates to true, so count increments by 1 for each, becoming 2 and then 3.
After the forEach loop finishes, the count variable holds the value 3. Therefore, when you log count, you get the output C: 3.</i>

</p>
</details>