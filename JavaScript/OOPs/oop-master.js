let car = {
  make: "Toyota",
  model: "Hilux",
  year: 2020,
  start: function () {
    return `This ${this.make} car is Purchased in ${this.year}`;
  },
};

// console.log(car.start());

function Person(name, age) {
  this.name = name;
  this.age = age;
}
let john = new Person("John Doe", 20);
// console.log(john.name);

function Animal(type) {
  this.type = type;
}
Animal.prototype.speak = function () {
  return `${this.type} makes a sound`;
};

Array.prototype.adarsh = function () {
  return `Custom method ${this}`;
};
let myArray = [1, 2, 3];
// console.log(myArray.adarsh());
let myNewArray = [1, 2, 3, 4, 5, 6];
// console.log(myNewArray.adarsh());

class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  start() {
    return `${this.model} is a car from ${this.make}`;
  }
}

class Car extends Vehicle {
  drive() {
    return `${this.make} : This is an Inheritance Example`;
  }
}

let myCar = new Car("Land Rover", "Defender");
// console.log(myCar.start());
// console.log(myCar.drive());

let vehOne = new Vehicle("Land Rover", "Defender");
// console.log(vehOne.make);

// Encapsulation

class BankAccount {
  #balance = 100;

  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }

  getBalance() {
    return `$ ${this.#balance}`;
  }
}

let account = new BankAccount();
// console.log(account.getBalance());

// Abstraction

class CoffeeMachine {
  start() {
    // call DB
    // filter value
    return `Starting the machine...`;
  }

  brewCoffee() {
    // Complex Calculations
    return `Brewing Coffee`;
  }

  pressStartButton() {
    let msg1 = this.start();
    let msg2 = this.brewCoffee();
    return `${msg1} \n${msg2}`;
  }
}

let myMachine = new CoffeeMachine();
// console.log(myMachine.start());
// console.log(myMachine.brewCoffee());
// console.log(myMachine.pressStartButton());

// Polymorphism

class Bird {
  fly() {
    return `Flying...`;
  }
}

class Penguine extends Bird {
  fly() {
    return `Penguins can't fly`;
  }
}

let bird = new Bird();
let penguine = new Penguine();

// console.log(`Birds: `+bird.fly());
// console.log(`Penguins: `+penguine.fly());

// Static Method

class Calculator {
  static add(a, b) {
    return a + b;
  }
}

let miniCalc = new Calculator();
// console.log(Calculator.add(2, 3));

// Getters and Setters

class Employee {
  #salary;
  constructor(name, salary) {
    if (salary < 0) {
      throw new error("Salary cannot be in Negative.");
    }
    this.name = name;
    this.#salary = salary;
  }

  get salary() {
    return `You are not allowed to see Salary`;
  }

  set salary(value) {
    if (value < 0) {
      console.error("Invalid Salary");
    } else {
      this._salary = value;
    }
  }
}

let emp = new Employee("Alex", -50000);
console.log(emp.salary);

emp.salary = 60000;
