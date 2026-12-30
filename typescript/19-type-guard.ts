function format(v: string | number) {
  return typeof v === "string" ? v.toUpperCase() : v.toFixed(2);
}
console.log(format(3.14159));

export {};
