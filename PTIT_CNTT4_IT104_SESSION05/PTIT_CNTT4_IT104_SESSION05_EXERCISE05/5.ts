class Rectangle {
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  // Getters
  getWidth(): number {
    return this.width;
  }

  getHeight(): number {
    return this.height;
  }

  // Setters
  setWidth(width: number): void {
    this.width = width;
  }

  setHeight(height: number): void {
    this.height = height;
  }

  // Calculate area
  getArea(): number {
    return this.width * this.height;
  }

  // Calculate perimeter
  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

// Create instance
const rect = new Rectangle(10, 5);
console.log(`Width: ${rect.getWidth()}, Height: ${rect.getHeight()}`);
console.log(`Area: ${rect.getArea()}, Perimeter: ${rect.getPerimeter()}`);

// Update dimensions
rect.setWidth(20);
rect.setHeight(10);
console.log(`Updated Width: ${rect.getWidth()}, Updated Height: ${rect.getHeight()}`);
console.log(`Updated Area: ${rect.getArea()}, Updated Perimeter: ${rect.getPerimeter()}`);
