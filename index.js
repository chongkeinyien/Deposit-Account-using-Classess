// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();


class BankAccount {
  constructor(accountHolderName,balance){
    this.accountHolderName = accountHolderName;
    this.balance = balance;
  }
  deposit(amount){
    this.balance+=amount
    console.log(`You have deposited ${amount} into your balance.`)
  }
}

const account = new BankAccount("John Doe", 1000)
console.log(`${account.accountHolderName} had balance of ${account.balance}`)
account.deposit(800)
console.log(`Currently, ${account.accountHolderName} has balance of ${account.balance}`)

