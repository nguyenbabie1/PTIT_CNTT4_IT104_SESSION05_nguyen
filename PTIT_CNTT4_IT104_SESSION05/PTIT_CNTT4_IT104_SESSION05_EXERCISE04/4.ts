class Vehicle {
  public name: string;
  protected year: number;
  private company: string;
  readonly id: number;

  constructor(id: number, name: string, year: number, company: string) {
    this.id = id;
    this.name = name;
    this.year = year;
    this.company = company;
  }

  printInfo(): void {
    console.log(`ID: ${this.id}, Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`);
  }
}

const vehicle1 = new Vehicle(101, "Camry", 2021, "Toyota");
vehicle1.printInfo();
