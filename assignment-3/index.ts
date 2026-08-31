import type { AccountBio } from "./account.interface";

const mockCustomer: AccountBio = {
  customerId: 12,
  customerName: "Nebolisa Ugochukwu",
  accountNo: "123456789",
  accountType: "savings",
  balance: 100_000,
};

abstract class Account {
  customer: AccountBio;

  constructor(customer: AccountBio) {
    this.customer = customer;
  }

  checkBalance() {
    console.log(
      `Your current ${this.customer.accountType} balance is: `,
      this.customer.balance,
    );
  }

  deposit(amount: number) {
    if (amount < 0) throw new Error("Deposit amount can't be negative");
    this.customer.balance += amount;
  }

  withdraw(amount: number) {
    if (amount < 0) throw new Error("Withdrawal amount can't be negative");
    this.customer.balance -= amount;
  }
}

class SavingsAccount extends Account {
  private INTEREST_PERCENTAGE = 5;

  constructor(customer: AccountBio) {
    super({ ...customer, accountType: "savings" });
  }

  private calculateInterest(amount: number): number {
    return amount * (this.INTEREST_PERCENTAGE / 100);
  }

  override deposit(amount: number) {
    if (amount < 0) throw new Error("Deposit amount can't be negative");
    const interest = this.calculateInterest(amount);
    this.customer.balance += amount + interest;
  }
}

class BusinessAccount extends Account {
  private TRANSACTION_FEE = 500;

  constructor(customer: AccountBio) {
    super({ ...customer, accountType: "business" });
  }

  override withdraw(amount: number) {
    if (amount < 0) throw new Error("Withdrawal amount can't be negative");
    this.customer.balance -= amount + this.TRANSACTION_FEE;
  }
}

class PremiumAccount extends Account {
  private PROCESSING_FEE_PERCENTAGE = 2;
  private WITHDRAWAL_THRESHOLD = 500_000;

  constructor(customer: AccountBio) {
    super({ ...customer, accountType: "premium" });
  }

  override withdraw(amount: number) {
    if (amount < 0) throw new Error("Withdrawal amount can't be negative");
    if (amount > this.WITHDRAWAL_THRESHOLD) {
      const fee = amount * (this.PROCESSING_FEE_PERCENTAGE / 100);
      this.customer.balance -= amount + fee;
    } else {
      this.customer.balance -= amount;
    }
  }
}

console.log("=== Assignment 3 ===");
const savingsAccount = new SavingsAccount(mockCustomer);
const businessAccount = new BusinessAccount(mockCustomer);
const premiumAccount = new PremiumAccount(mockCustomer);

savingsAccount.checkBalance();
savingsAccount.deposit(20_000);
savingsAccount.withdraw(4_000);
savingsAccount.checkBalance();

businessAccount.checkBalance();
businessAccount.withdraw(20_000);
businessAccount.checkBalance();

premiumAccount.deposit(1_000_000);
premiumAccount.checkBalance();
premiumAccount.withdraw(600_000);
premiumAccount.checkBalance();
