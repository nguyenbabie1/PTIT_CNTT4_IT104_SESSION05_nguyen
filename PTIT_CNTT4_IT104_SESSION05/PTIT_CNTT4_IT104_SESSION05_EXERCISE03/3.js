"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`);
    }
}
const employee1 = new Employee("Lai Thuy Nga", "meme", "0123456789");
employee1.printInfo();
//# sourceMappingURL=3.js.map