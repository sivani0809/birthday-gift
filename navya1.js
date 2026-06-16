

let form=document.getElementById('form')
let image1=document.getElementById('image1')
let image2=document.getElementById('image2')
let image3=document.getElementById('image3')
let heading=document.getElementById('heading')
let emoji=document.getElementById('emoji')
let song=document.getElementById('song')
let emojis=['🎶','💗','💗','💗','💗','💗','💗','💗','💗','💗','💗','💗','💗','💗','💗','💗']

form.addEventListener('submit',(e)=>{
e.preventDefault()
let i=0
let inter=setInterval(()=>{
emoji.innerHTML +=emojis[i]+""
i++
if(i===emojis.length){
    clearInterval(inter)
}


},1000)

song.play()
heading.style.display="none"





    setTimeout(() => {
       image1.style.display="block" 
    }, 3000);

      setTimeout(() => {
        image2.style.display="block" 
    }, 4500);

      setTimeout(() => {
          image3.style.display="block" 
    }, 5800);

  setTimeout(() => {
          heading.style.display="block" 
    }, 2000);



})