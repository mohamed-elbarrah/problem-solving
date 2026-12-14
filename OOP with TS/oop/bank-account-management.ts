type transactionType = "DEPOSIT" | "WITHDRAW" | "TRANSFER_IN" | "TRANSFER_OUT";

class Transaction {
  readonly id: number;
  readonly type: transactionType;
  readonly amount: number;
  readonly date: Date;

  constructor(
    id: number,
    type: transactionType,
    amount: number,
    date: Date = new Date(),
  ) {
    this.id = id;
    this.type = type;
    this.amount = amount;
    this.date = date;
  }
}

class BankAccount {
  // private only allow access to the calss members(methodes and atributes)  from within the calss...
  private balance: number = 0;
  readonly accountNumber: string;
  readonly ownerName: string;
  private readonly transactions: Transaction[] = [];

  constructor(
    accountNumber: string,
    ownerName: string,
    initialBalance: number,
  ) {
    if (initialBalance < 0 || !Number.isFinite(initialBalance)) {
      throw new Error("the amount must be greader then or equal 0...");
    }
    this.accountNumber = accountNumber;
    this.ownerName = ownerName;
    this.balance = initialBalance;
  }

  getBalance() {
    return this.balance;
  }

  private addTransaction(id: number, type: transactionType, amount: number) {
    const transaction = new Transaction(id, type, amount);
    this.transactions.push(transaction);
  }

  deposit(amount: number): boolean {
    if (amount > 0 && Number.isFinite(amount)) {
      this.balance += amount;
      const id = this.transactions.length + 1;
      this.addTransaction(id, "DEPOSIT", amount);

      return true;
    }
    return false;
  }

  withdraw(amount: number): boolean {
    if (amount > 0 && this.balance >= amount && Number.isFinite(amount)) {
      this.balance -= amount;
      const id = this.transactions.length + 1;
      this.addTransaction(id, "WITHDRAW", amount);
      return true;
    }
    return false;
  }

  transfer(amount: number, targetAccount: BankAccount): boolean {
    if (this.accountNumber === targetAccount.accountNumber) {
      return false;
    }
    if (amount > 0 && this.balance >= amount && Number.isFinite(amount)) {
      this.balance -= amount;
      targetAccount.balance += amount;
      const idCurrent = this.transactions.length + 1;
      this.addTransaction(idCurrent, "TRANSFER_OUT", amount);
      const idTarget = targetAccount.transactions.length + 1;
      targetAccount.addTransaction(idTarget, "TRANSFER_IN", amount);
      return true;
    }
    return false;
  }

  getTransactions(): readonly Transaction[] {
    return this.transactions.map((t) => ({
      id: t.id,
      amount: t.amount,
      type: t.type,
      date: new Date(t.date),
    }));
  }
}

class Bank {
  private accounts: BankAccount[] = [];

  createAccount(
    accountNumber: string,
    ownerName: string,
    initialBalance: number,
  ): BankAccount {
    const numberAlreadyUsed = this.accounts.some(
      (account) => account.accountNumber === accountNumber,
    );

    if (numberAlreadyUsed) {
      throw new Error(`account number already exist!!`);
    }
    const account = new BankAccount(accountNumber, ownerName, initialBalance);
    this.accounts.push(account);
    return account;
  }
}

const bank = new Bank();

const account1 = bank.createAccount("ACC-001", "Ahmed", 1000);
// const account3 = bank.createAccount("ACC-001", "mohamed", 1000);
const account2 = bank.createAccount("ACC-002", "Youssef", 500);

account1.deposit(200);
account1.withdraw(100);
account1.transfer(300, account2);
account2.withdraw(100);
console.log(account1.ownerName, " -> ", account1.getBalance());
console.log(account1.ownerName, " -> ", account1.getTransactions());
console.log(account2.ownerName, " -> ", account2.getBalance());
// account2.getTransactionss().push(new Transaction(6, "TRANSFER", 8888)); // try hack history by manupulate getTransactionss() out of class
console.log(account2.ownerName, " -> ", account2.getTransactions());
