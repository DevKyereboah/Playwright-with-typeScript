class Animal {
    hunger : number = 1;
    health : number =2;
    protected coordx : number =3;
    protected coordy : number =4;
    setCoordx(x:number){
        this.coordx = x;
    }

    setCoordY(y:number){
        this.coordy = y;
    }
    eat(){
        console.log("i am eating")
    }
    sleep(){
        console.log("i am sleeping")
    }
    move(){
        console.log("i am moving")
    }
    makeNoise(){
        console.log("i am making noise")
    }
}
class Dog extends Animal {
    makeNoise(){
        console.log('bark')
    }

    returnToQwner(){
        console.log(`I am at (${this.coordx}, ${this.coordy}), and now i am returning to my owner`)
    }
}
class Cat extends Animal {
}

const dog = new Dog()
dog.setCoordY(10)
dog.setCoordx(10)
dog.returnToQwner()
const cat = new Cat()

dog.makeNoise()
cat.makeNoise()