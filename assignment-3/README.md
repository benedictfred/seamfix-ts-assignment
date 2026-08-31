# Assignment 3 of Week 2: The Smart Banking System

## Overview

A bank wants you to build a small banking system using TypeScript and Object-Oriented Programming. The bank has different types of accounts, and each account follows different rules.

## Account Types

### 1. Customer Information

Every bank customer should have information such as: Customer ID, Customer name, Account number, Balance.

The bank should be able to:

- Deposit money
- Withdraw money
- Check balance
- Display account information

### 2. Savings Account

A savings account has a special rule. Whenever the customer deposits money, the bank gives the customer interest.

**Example:**

- Initial balance: ₦100,000
- Deposit: ₦20,000
- Interest: 5%
- New balance should include the deposit and the interest

The savings account should also have a method for calculating interest.

### 3. Business Account

A business account works differently. Business customers can withdraw money, but every withdrawal has a transaction fee of ₦500.

**Example:**

- Balance: ₦100,000
- Customer withdraws: ₦20,000
- Transaction fee: ₦500
- Remaining balance: ₦79,500

The business account should have its own withdrawal behavior.

## Your Task

Using TypeScript and OOP, build the banking system. Your solution should contain:

- **Interfaces:** Create an interface that describes the information a bank account should have.
- **Classes:** Create appropriate classes for the different types of bank accounts.
- **Constructor:** A new account should receive the necessary information when it is created. For example: `new SavingsAccount(...)` and `new BusinessAccount(...)`
- **Methods:** Your accounts should have methods such as: `deposit()`, `withdraw()`, `getBalance()`, `displayAccount()`.

## Bonus Challenge: Premium Account

Add a third account type to your system:

**Premium Account:** Premium customers have a different rule. A premium customer can withdraw money without paying the normal transaction fee. However, if the withdrawal exceeds ₦500,000, the bank charges a 2% processing fee.

**Example:**

- Withdrawal: ₦600,000
- Processing fee: 2%
- Fee: ₦12,000

Add this account to your system without breaking the existing accounts.

## Final Challenge

After writing your code, create at least three accounts and demonstrate:

- Create account
- Deposit
- Withdraw
