class _Animal{
    name: string;
    age: number;
    species: string;
    constructor(name: string, age: number, species: string) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak():void {
        console.log(`${this.name} makes a sound.`);
    }
    setName(name: string): void {
        this.name = name;
    }
    getInfo(): string {
        return `Name: ${this.name}, Age: ${this.age}, Species: ${this.species}`;
    }
}
// lop chó
class _Dog extends _Animal {
    public breed : string;
    constructor(name: string, age: number, species: string) {
        super(name, age, species);
        this.name = name;
        this.age = age;
        this.species = species;
    }
   speek(): void {
         console.log(`${this.name} gau gau`);
    }
}
// lop mèo
class _Cat extends _Animal {
    public breed: string;
    constructor(name: string, age: number, species: string) {
        super(name, age, species);
        this.name = name;
        this.age = age;
        this.species = species;
    }
   speek(): void {
         console.log(`${this.name} meo meo`);
    }
}
let gaugau = new _Dog("Gau", 3, "Chó");
let meomeo = new _Cat("Meo", 2, "Mèo");
console.log(gaugau.getInfo());
gaugau.speek();
console.log(meomeo.getInfo());
meomeo.speek();