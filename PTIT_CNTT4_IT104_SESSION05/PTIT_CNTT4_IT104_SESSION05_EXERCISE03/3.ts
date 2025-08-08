class Employee {
  public name: string;
  protected company: string;
  private phone: string;

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }

  printInfo(): void {
    console.log(`Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`);
  }
}

const employee1 = new Employee("Lai Thuy Nga", "meme", "0123456789");
employee1.printInfo();
