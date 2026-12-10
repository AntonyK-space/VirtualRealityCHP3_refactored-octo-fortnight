let rnd = (l,u) => Math.random() * (u-l) + l
let scene, camera, target, ball, rndenemy, kitkat, cones = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  target = document.querySelector("#target");
  target0 = document.querySelector("#target0");
  kitkat = document.querySelector("#kitkat");
  // Challenge 2 - Create a variable for the second target
  ball = document.querySelector("#ball");
  ball.x = -1;
  ball.dx = -0.02;
  ball.xx = -0.009;

  rndenemy = document.querySelector("#hollow");
  rndenemy.x = -25;
  rndenemy.dx = 4;
  
  setTimeout(loop,100);
})

function loop(){
  
  ball.x += ball.dx;
  ball.dx += ball.xx;
  ball.object3D.position.x = ball.x;

  rndenemy.x += rndenemy.dx;
  rndenemy.object3D.position.x = rndenemy.x

  let d1 = distance(ball, target);
  let d2 = distance(ball, target0);
  let d3 = distance(rndenemy, kitkat);
  //Challenge 3 - Store the distance between the ball and the second target

  output.setAttribute("value",`d1= ${d1}\nd2=${d2}\nd3=${d3}`);

  /*  Challenge 4
      Modify the decision below so that the direction of the ball is reversed 
      when the distance between target 1 OR target 2 is less than 1
  */
  if(d1 < 1 || d2 < 1){
    ball.dx = -ball.dx;
  }
  if(d3 < 10){
    rndenemy.dx = rndenemy.dx * .01;
  }

  window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}