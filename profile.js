// profile.js - my profile card
const firstName = "Ketevan";
const city = "Tbilisi";
let age = 36;
let sessionsDone = 1;
let isStudent = true;

// ერთ-ერთი let ცვლადის მნიშვნელობის შეცვლა
sessionsDone = sessionsDone + 1;

// პროფილის ბარათის დაბეჭდვა template literal-ით
console.log(`Hi, I am ${firstName}. I live in ${city} and I am ${age} years old.
Sessions completed: ${sessionsDone}.
Student status: ${isStudent}.`);

// სამი ცვლადის ტიპის შემოწმება typeof-ით
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);