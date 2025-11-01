class Character {
    health : number = 100;
}

class Mario {}

class Luigi {}

class Peach{}

class Hero{
    hunger : number = 50;
    health : number = 80;

    attack(){
        console.log("i am attacking")
    }
    eat(){
        console.log("i am eating")
    }
}

 class Archer extends Hero{
        arrows :number = 100;
}

class Mage extends Hero{

}

class Knight extends Hero{

}