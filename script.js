let button=document.querySelectorAll('#number')
let clear=document.querySelector('#remove')
let del=document.querySelector('#delete')
let input=document.querySelector('#area')
let s=""
button.forEach((box)=>{
    box.addEventListener('click',()=>{

          if(box.textContent=='='){
            s=eval(s)
            input.value=s
        }
        else if (box.textContent=='%'){
            s=eval(s)/100;
            input.value=s;
        }
        else if(box.textContent=='x'){
            s=s+'*';
            input.value=s;
        }
        else{
        s=s+box.textContent;
        input.value=s
    }
    })
})
clear.addEventListener('click',()=>{
    s=""
    input.value=s
})
del.addEventListener('click',()=>{
    s=s.substring(0,s.length-1)
    input.value=s
})