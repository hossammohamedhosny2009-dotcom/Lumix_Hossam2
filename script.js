let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let lumix = document.querySelector('.lumix');
window.onscroll = function(){
    let value = scrollY ;
    stars.style.left = value + 'px';
     moon.style.top = value * 4 + 'px';
     mountains3.style.top = value * 2 + 'px';
     boat.style.top = river.offsetTop - 20 + 'px'; // 20px فوق النهر
     mountains4.style.top = value * 1.5 + 'px';
     river.style.top = value  + 'px';
      boat.style.left = value * 3   + 'px';
      lumix.style.fontSize = value   + 'px';
      if(scrollY >=67){
         lumix.style.fontSize = 67   + 'px';
          lumix.style.position = 'fixed';

          if(scrollY >=478){
              lumix.style.display = 'none';
          }else{
              lumix.style.display = 'block';
          }
        if(scrollY >= 127){
    document.querySelector('.main').style.background = 'linear-gradient(#376281, #010001)';
}
      }else{
    document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)';
}
}




