import Ship from "./ship.js";

export default class Gameboard {
  constructor() {
    this.size = 10;
    this.matrix = Array.from({ length: this.size }, () =>
      Array.from({ length: this.size }, () => null),
    );
    this.shipsList = [];
  }
  placeShip(ship, x, y, direction) {
    const len = ship.length;

    if (x < 0 || y < 0) return false;

    if (direction === 'horizontal' && y + len > this.size) return false;
    if (direction === 'vertical' && x + len > this.size) return false;

    // overlap check
    for (let i = 0; i < len; i++) {
      const r = direction === 'horizontal' ? x : x + i;
      const c = direction === 'horizontal' ? y + i : y;

      if (this.matrix[r][c] !== null) return false;
    }

    // placement
    for (let i = 0; i < len; i++) {
      const r = direction === 'horizontal' ? x : x + i;
      const c = direction === 'horizontal' ? y + i : y;

      this.matrix[r][c] = ship;
    }

    this.shipsList.push(ship);
    return true;
  }
}
