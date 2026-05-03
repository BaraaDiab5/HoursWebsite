const next= document.querySelector(".next");
const prevt= document.querySelector(".prevt");
const slide= document.querySelectorAll(".slide");

let currentindex= 0;

next.addEventListener('click',function(){
    if(currentindex == slide.length-1) currentindex = 0;
    else currentindex++;
    update();
})
prevt.addEventListener('click',function(){
    if(currentindex == 0) currentindex = slide.length-1;
    else currentindex--;
    update();
})

function update(){
    slide.forEach((s,index)=>{
        s.classList.remove('translate-x-0', 'translate-x-full', '-translate-x-full', 'opacity-100', 'opacity-0');
        if(index==currentindex) s.classList.add('translate-x-0', 'opacity-100');
        else s.classList.add('opacity-0','translate-x-full');

    })
}