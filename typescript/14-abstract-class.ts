abstract class Shape { abstract area(): number; }
class Square extends Shape {
  constructor(private side: number) { super(); }
  area() { return this.side * this.side; }
}
console.log(new Square(4).area());

export {};
