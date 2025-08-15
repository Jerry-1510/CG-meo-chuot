class Rat {
  constructor(name, weight, speed) {
    this.name = name;
    this.weight = weight;
    this.speed = speed;
    this.isAlive = true;
  }
  scream() {
    return `${this.name} kêu: "Chít chít!"`;
  }
}

class Cat {
  constructor(name, weight, maxSpeed) {
    this.name = name;
    this.weight = weight;
    this.maxSpeed = maxSpeed;
    this.caughtRat = null;
  }
  scream() {
    return `${this.name} kêu: "Meo meo!"`;
  }
  catchRat(rat) {
    if (this.maxSpeed > rat.speed) {
      this.caughtRat = rat;
      log(`${this.name} đã bắt được ${rat.name}.`);
    } else {
      log(`${this.name} không bắt được ${rat.name} vì nó chạy quá nhanh.`);
    }
  }
  eatRat() {
    if (this.caughtRat) {
      if (this.caughtRat.isAlive) {
        this.weight += this.caughtRat.weight;
        this.caughtRat.isAlive = false;
        log(
          `${this.name} đã ăn ${this.caughtRat.name} và nặng lên ${this.weight}kg.`
        );
      } else {
        log(`${this.caughtRat.name} đã chết rồi, không ăn được nữa.`);
      }
      this.caughtRat = null;
    } else {
      log(`${this.name} chưa bắt được con chuột nào.`);
    }
  }
}

// Khởi tạo đối tượng
let rat1 = new Rat("Jerry", 0.5, 10);
let cat1 = new Cat("Tom", 5, 15);

function log(message) {
  document.getElementById("log").innerHTML += message + "<br>";
}

function catCatchRat() {
  cat1.catchRat(rat1);
}

function catEatRat() {
  cat1.eatRat();
}
