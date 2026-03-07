//Task 3 
interface Point { x: number; y: number; z: number; }

class AsteroidFinder {
  private asteroid: Point;
  private history: Point[] = [];
  private readonly MAX = 100;

  constructor() {
    // Випадкова точка астероїда
    this.asteroid = {
      x: Math.floor(Math.random() * (this.MAX + 1)),
      y: Math.floor(Math.random() * (this.MAX + 1)),
      z: Math.floor(Math.random() * (this.MAX + 1))
    };
  }

  // Функція f(z) - відстань від зонда до астероїда
  private getDistance(z: Point): number {
    this.history.push(z);
    return Math.sqrt(
      Math.pow(z.x - this.asteroid.x, 2) +
      Math.pow(z.y - this.asteroid.y, 2) +
      Math.pow(z.z - this.asteroid.z, 2)
    );
  }

  public solve() {
    // Активуємо 3 зонди в кутах осей
    const p1 = { x: 0, y: 0, z: 0 };
    const p2 = { x: this.MAX, y: 0, z: 0 };
    const p3 = { x: 0, y: this.MAX, z: 0 };
    const p4 = { x: 0, y: 0, z: this.MAX };

    const r1 = this.getDistance(p1);
    const r2 = this.getDistance(p2);
    const r3 = this.getDistance(p3);
    const r4 = this.getDistance(p4);

    //розв'язуємо систему рівнянь для знаходження координат астероїда
    const x = (Math.pow(r1, 2) - Math.pow(r2, 2) + Math.pow(this.MAX, 2)) / (2 * this.MAX);
    const y = (Math.pow(r1, 2) - Math.pow(r3, 2) + Math.pow(this.MAX, 2)) / (2 * this.MAX);
    const z = (Math.pow(r1, 2) - Math.pow(r4, 2) + Math.pow(this.MAX, 2)) / (2 * this.MAX);

    const result = {
      asteroidLocation: { x: Math.round(x), y: Math.round(y), z: Math.round(z) },
      zondCoordinates: this.history,
      zondsSpent: this.history.length
    };

    return { result };
  }
}

const finder = new AsteroidFinder();
console.log(JSON.stringify(finder.solve(), null, 2));
