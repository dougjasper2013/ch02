import { User } from './user.js';

class Customer extends User {
  taxNumber = '';
  
  constructor(firstName, lastName) {
    super(firstName, lastName);
  }
}

var myCustomer = new Customer("Bugs", "Bunny");
console.log(myCustomer);
console.log(myCustomer.getFullname());
console.log(myCustomer.active);