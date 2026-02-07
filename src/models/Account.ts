class Account {
  readonly id: number;
  owner: string;
  private balance: number;

  constructor(id: number, owner: string, balance: number) {
    if (balance < 0) {
      throw new Error("Initial balance cannot be negative");
    }
    this.id = id;
    this.owner = owner;
    this.balance = balance;
  }

  getBalance(): number {
    return this.balance;
  }

  deposit(amount: number): number {
    if (amount <= 0) {
      throw new Error("Deposit a valid amount");
    }
    return (this.balance += amount);
  }

  withdraw(amount: number): number {
    if (amount <= 0) {
      throw new Error("Withdraw a valid amount");
    }

    if (amount > this.balance) {
      throw new Error("Insufficient funds");
    }
    return (this.balance -= amount);
  }
}
