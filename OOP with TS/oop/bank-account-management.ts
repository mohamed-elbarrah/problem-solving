type transactionType = "DEPOSIT" | "WITHDRAW" | "TRANSFER";

class Transactions {
  id: number;
  type: transactionType;
  amount: number;

  constructor(id: number, type: transactionType, amount: number) {
    this.id = id;
    this.type = type;
    this.amount = amount;
  }
}

class BankAccount {
  protected balance: number = 0;
  id: string;
  ownerName: string;
  private transactions: Transactions[] = [];

  constructor(id: string, ownerName: string, initialBalance: number) {
    this.id = id;
    this.ownerName = ownerName;
    this.balance = initialBalance;
  }

  getBalance() {
    return this.balance;
  }

  deposit(amount: number): boolean {
    if (amount > 0) {
      this.balance += amount;
      const id = this.transactions.length + 1;
      const transaction = new Transactions(id, "DEPOSIT", amount);
      this.transactions.push(transaction);
      return true;
    }
    return false;
  }

  withdraw(amount: number): boolean {
    if (amount > 0 && this.balance >= amount) {
      this.balance -= amount;
      const id = this.transactions.length + 1;
      const transaction = new Transactions(id, "WITHDRAW", amount);
      this.transactions.push(transaction);
      return true;
    }
    return false;
  }

  transfer(amount: number, targetAccount: BankAccount): void {
    if (this.withdraw(amount)) {
      targetAccount.deposit(amount);
      const id = this.transactions.length + 1;
      const transaction = new Transactions(id, "TRANSFER", amount);
      this.transactions.push(transaction);
    }
  }

  getTransactions(): Transactions[] {
    return this.transactions;
  }
}

const account1 = new BankAccount("ACC-001", "Ahmed", 1000);
const account2 = new BankAccount("ACC-002", "Youssef", 500);

account1.deposit(200);
account1.withdraw(100);
account1.transfer(300, account2);
console.log(account1.ownerName, " -> ", account1.getBalance());
console.log(account1.ownerName, " -> ", account1.getTransactions());
console.log(account2.ownerName, " -> ", account2.getBalance());
console.log(account2.ownerName, " -> ", account2.getTransactions());
