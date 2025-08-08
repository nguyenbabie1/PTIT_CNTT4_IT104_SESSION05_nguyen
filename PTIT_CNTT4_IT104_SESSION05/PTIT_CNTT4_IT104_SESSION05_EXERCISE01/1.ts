class Vehicle {
  name: string;
  year: number;
  company: string;

  constructor(name: string, year: number, company: string) {
    this.name = name;
    this.year = year;
    this.company = company;
  }

  printInfo() {
    console.log(`Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`);
  }
}

const vehicle1 = new Vehicle("Nissan", 2024, "GTR-35");
const vehicle2 = new Vehicle("Model S", 2022, "Tesla");
vehicle1.printInfo();
vehicle2.printInfo();
