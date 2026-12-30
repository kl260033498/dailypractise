function greet(name?: string) { return `Hello ${name ?? "Guest"}`; }
console.log(greet());

export {};
