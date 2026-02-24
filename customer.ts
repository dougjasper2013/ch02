import { User } from './user';

class Customer extends User {
  taxNumber: number;
  constructor(firstName: string, lastName: string) {
    super(firstName, lastName);
  }
}

const account: User | Customer = undefined;

if (account instanceof Customer) {
  const taxNo = account.taxNumber;
} else {
  // const name = account.getFullname();
}

 var myCustomer = new Customer("Bugs", "Bunny");
 console.log(myCustomer);
 console.log(myCustomer.getFullname());
 console.log(myCustomer.active);