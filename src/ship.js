export default class Ship {
  constructor(length) {
    this.numhit = 0;
    this.sunk = false;
    this.length = length;
  }
  hit() {
    this.numhit++;
  }
  isSunk() {
    if (this.length == this.numhit) {
      this.sunk = true;
    }
    return this.sunk;
  }
}
