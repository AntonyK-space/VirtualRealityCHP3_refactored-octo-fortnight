let scene, car, house;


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
  house.x = .01;
  house.y = .1;
  house.z = .01;
  house.dx = .001;
  house.dy = .001;
  house.dz = .001;

  car.addEventListener("click",function(){
    car.drive = true;
  })

      
  loop();
})

function loop(){
  if(car.drive){
    car.dx += car.xx;
    car.x += car.dx;
    car.setAttribute("position",{x:car.x, y:0, z:0});
  }
    
  window.requestAnimationFrame(loop);
}