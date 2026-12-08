let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let time_text, score_text, balls = [], t = 60, s = 0;

/* Challenge 3
   Create a variable to store score and set it to 0. 
   Create a variable to store the reference to the <a-text> for 
   displaying the score created in Challenge 1
*/ 


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  time_text = document.getElementById("time");
  score_text = document.getElementById("score");
  // Challenge 4: Assign the variable to the <a-text> for displaying the score

  for(let i = 0;i < 999; i++){
    let x = rnd(-50,50);
    let y = rnd(5,20);
    let z = rnd(-50,50);

    balls.push(new Ball(x,y,z));
  }
  countdown();
  loop();
})

function countdown(){
  time_text.setAttribute("value",`Time: ${t}`);
  t--;
  setTimeout(countdown,1000);
}

function loop(){
  // Challenge 5:  Display the score in the HUD
  score_text.setAttribute("value",`Score ${s}`);
  for(let ball of balls){
    ball.move();
  }
  window.requestAnimationFrame(loop);
}

// Challenge 6 is in the Ball class