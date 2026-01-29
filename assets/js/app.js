const cl = console.log;

const acchead = [...document.querySelectorAll('.accopanel')]

function onheadclick(eve){
     let getclassname = eve.target.className
     let getactive = document.querySelector('.acchead.active')
   
    getactive?.classList.remove('active')
    eve.target.classList.add('active')

    if(getclassname.includes('active')){
        eve.target.classList.remove('active')
    }else{
        eve.target.classList.add('active')
    }
}


acchead .forEach((h4)=>{
    h4.addEventListener('click',onheadclick)
})