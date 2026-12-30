class Account {
  constructor(private balance: number = 0) {}
  deposit(x: number) { this.balance += x; }
  getBalance() { return this.balance; }
}
const acc = new Account();
acc.deposit(500);
console.log(acc.getBalance());

export {};
