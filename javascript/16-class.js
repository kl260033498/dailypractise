class Car {
  constructor(brand) { this.brand = brand; }
  start() { return `${this.brand} started`; }
}
console.log(new Car("Tata").start());
