function first<T>(items: T[]): T | undefined { return items[0]; }
console.log(first<string>(["a", "b"]));

export {};
