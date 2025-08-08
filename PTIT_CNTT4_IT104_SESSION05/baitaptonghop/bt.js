"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
class _Animal {
    name;
    age;
    species;
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak() {
        console.log(`${this.name} makes a sound.`);
    }
    setName(name) {
        this.name = name;
    }
    getInfo() {
        return `Name: ${this.name}, Age: ${this.age}, Species: ${this.species}`;
    }
}
// lop chó
class _Dog extends _Animal {
    breed;
    constructor(name, age, species) {
        super(name, age, species);
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speek() {
        console.log(`${this.name} gau gau`);
    }
}
// lop mèo
class _Cat extends _Animal {
    breed;
    constructor(name, age, species) {
        super(name, age, species);
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speek() {
        console.log(`${this.name} meo meo`);
    }
}
let gaugau = new _Dog("Gau", 3, "Chó");
let meomeo = new _Cat("Meo", 2, "Mèo");
console.log(gaugau.getInfo());
gaugau.speek();
console.log(meomeo.getInfo());
meomeo.speek();
//# sourceMappingURL=bt.js.map