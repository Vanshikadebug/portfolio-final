// LOADER

window.addEventListener("load",()=>{

  setTimeout(()=>{

    document.getElementById("loader")
    .style.display="none";

  },2000);

});


// TYPING EFFECT

var typed = new Typed(".typing",{

  strings:[
    "Frontend Developer",
    "Creative Coder",
    "UI Designer",
    "CSE Student"
  ],

  typeSpeed:80,
  backSpeed:50,
  loop:true

});


// AOS

AOS.init({

  duration:1200,
  once:false

});


// CURSOR EFFECT

const cursor =
document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left =
  e.clientX + "px";

  cursor.style.top =
  e.clientY + "px";

});


// SCROLL BAR

window.addEventListener("scroll",()=>{

  let scroll =
  document.documentElement.scrollTop;

  let height =
  document.documentElement.scrollHeight -
  document.documentElement.clientHeight;

  let scrolled =
  (scroll/height)*100;

  document.getElementById("progress-bar")
  .style.width = scrolled + "%";

});


// COUNTER

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

  counter.innerText='0';

  const updateCounter = ()=>{

    const target =
    +counter.getAttribute("data-target");

    const c =
    +counter.innerText;

    const increment =
    target / 100;

    if(c < target){

      counter.innerText =
      `${Math.ceil(c + increment)}`;

      setTimeout(updateCounter,20);

    }

    else{

      counter.innerText =
      target;

    }

  };

  updateCounter();

});


// PARTICLES

particlesJS("particles-js",{

  particles:{

    number:{
      value:80
    },

    size:{
      value:3
    },

    color:{
      value:"#ff004f"
    },

    line_linked:{
      enable:true,
      color:"#ff004f"
    },

    move:{
      speed:2
    }

  }

});