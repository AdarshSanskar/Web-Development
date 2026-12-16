function Person(name) {
  this.name = name;
}

Person.prototype.greet = function () {
  console.log(`Hello my Name is ${this.name}`);
};

let adarsh = new Person("Adarsh");
adarsh.greet();
