class ObjectExample {
    constructor() {
        this.name = 'sarah';
        this.health = 100;
        this.isInvincible = false;
        this.crush = 'Daniel';
    }
    greet() {
        console.log("hello world");
    }
}
const obj1 = new ObjectExample();
// console.log(obj1)
obj1.name;
obj1.health;
obj1.isInvincible;
obj1.greet();
const obj2 = new ObjectExample();
obj2.name = "Kyereboah";
obj2.health = 80;
obj2.isInvincible = true;
const obj3 = new ObjectExample();
obj3.name = "Ama";
obj3.health = 90;
obj3.isInvincible = true;
