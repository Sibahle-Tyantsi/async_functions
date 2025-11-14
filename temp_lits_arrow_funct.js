
const multiLineString = `
My favourite color is blue.
My favourite food is pasta.
I love cats.
`;

console.log(multiLineString);

const createUserCard = (name, age) => {
    return `
        <div class="user-card">
            <h2>${name}</h2>
            <p>Age: ${age}</p>
        </div>
    `;
};

console.log(createUserCard("Sibahle", 21));

function add(a, b) {
    return a + b;
}

const addArrow = (a, b) => a + b;

console.log("Add using arrow:", addArrow(5, 7));

const numbers = [2, 5, 8, 10];

const doubled = numbers.map(num => num * 2);

const filtered = numbers.filter(num => num > 5);

const sum = numbers.reduce((total, num) => total + num, 0);

console.log("Doubled:", doubled);
console.log("Filtered:", filtered);
console.log("Sum:", sum);
