"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    setWidth(width) {
        this.width = width;
    }
    setHeight(height) {
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

const rect = new Rectangle(10, 5);
console.log(`Width: ${rect.getWidth()}, Height: ${rect.getHeight()}`);
console.log(`Area: ${rect.getArea()}, Perimeter: ${rect.getPerimeter()}`);

rect.setWidth(20);
rect.setHeight(10);
console.log(`Updated Width: ${rect.getWidth()}, Updated Height: ${rect.getHeight()}`);
console.log(`Updated Area: ${rect.getArea()}, Updated Perimeter: ${rect.getPerimeter()}`);
//# sourceMappingURL=5.js.map