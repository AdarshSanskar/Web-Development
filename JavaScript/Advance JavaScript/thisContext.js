const person = {
  name: "Adarsh",
  greet() {
    console.log(`Hi I am ${this.name}`);
  },
};

person.greet();

const greetFunction = person.greet; // Transfering the Reference to another Function
greetFunction();

const boundGreet = person.greet.bind({ name: "Sanskar" });
boundGreet();
