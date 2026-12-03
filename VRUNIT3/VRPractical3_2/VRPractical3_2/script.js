let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, car, house;
let ufoes = [ ];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")

  car = document.getElementById("carTemplate");
  car.x = .1;
  car.dx = .001;
  car.xx = .0001;

  car.addEventListener("click",function(){
    car.drive = true;
  })

  house = document.getElementById("large_houseTemplate");
  house.x = -15;
  house.y = 0;
  house.z = -5;
  house.dx = .01;
  house.dy = .001;
  house.dz = .01;
  house.yy = .0001;

  house.addEventListener("click",function(){
    house.crumble = true;
  })

   for(let i = 0; i < 50; i++){
     let x = rnd(-20,20);
     let y = rnd(50, 500);
     let z = rnd(-20,20);
     let ufo = new UFO(x, y, z);
     ufoes.push( ufo );
   }

      
  loop();
})

function loop(){
  if(car.drive){
    car.dx += car.xx;
    car.x += car.dx;
    car.setAttribute("position",{x:car.x, y:0, z:0});
  }
  if(house.crumble){
    house.dy += house.yy;
    house.y -= house.dy;
    house.setAttribute("position",{x:-15, y:house.y, z:-5});
  }

  for(let ufo of ufoes){
    ufo.fall();
    ufo.breakdance();
    //ufo.growth();
  }
    
  window.requestAnimationFrame(loop);
}