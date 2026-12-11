// interface type {}
// class Transactions {
//   id: string;
//   type: string;
//   amount: number;
// }

class BankAccount {
  private balance: number = 0;
  id: string;
  ownerName: string;

  constructor(id: string, ownerName: string, initialBalance: number) {
    this.id = id;
    this.ownerName = ownerName;
    this.balance = initialBalance;
  }

  getBalance() {
    return this.balance;
  }

  deposit(amount: number) {
    this.balance += amount;
  }

  withdraw(amount: number) {
    this.balance -= amount;
  }

  transfer(amount: number, targetAccount: BankAccount) {
    this.balance -= amount;
    targetAccount.deposit(amount);
  }
}

const account1 = new BankAccount("ACC-001", "Ahmed", 1000);
const account2 = new BankAccount("ACC-002", "Youssef", 500);

account1.deposit(200);
account1.withdraw(100);
account1.transfer(300, account2);
console.log(account1.ownerName, " -> ", account1.getBalance());
console.log(account2.ownerName, " -> ", account2.getBalance());
