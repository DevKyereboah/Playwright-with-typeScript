class Player{
    health : number = 20
    speed : number = 40

greet(){
    console.log('hello world')
}
}
const mario = new Player();
mario.health = 10;
mario.speed = 50;
mario.greet();