class Animal { speak(): string { return "..."; } }
class Dog extends Animal { speak(): string { return "Woof"; } }
console.log(new Dog().speak());

export {};
