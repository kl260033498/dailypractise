interface Todo { title: string; done: boolean; }
const update: Partial<Todo> = { done: true };
console.log(update);

export {};
