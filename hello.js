// luam toate butoanele 
// luam toate numerele din p
// facem eveniment pe start
// construiesc o variabila cu setIntreval()
// crestem milisecundele
// cand milisecundele = 100 creste o secunda
// cand secundele ajung la 60 creste o minuta
// facem eveniment pe oprire cu clearInterval()
// facem eveniment pe reset pentru a reseta si a opri intervalul

let start = document.querySelector(".start")
let stop = document.querySelector(".stop")
let reset = document.querySelector(".reset")
let min = document.querySelector(".min")
let s = document.querySelector(".s")
let ms = document.querySelector(".ms")
let timer = document.querySelector(".timer")
let interval
let running = false
start.addEventListener("click", ()=>{
  if(running){
   return 
  }
    interval = setInterval(()=>{
    ms.innerHTML++
    if(ms.innerHTML<10){
      ms.innerHTML = "0"+ Number(ms.innerHTML)
    }
    if(s.innerHTML<10){
      s.innerHTML = "0"+ Number(s.innerHTML)
    }
    if(min.innerHTML<10){
      min.innerHTML = "0"+ Number(min.innerHTML)
    }
    if(ms.innerHTML>99){
      s.innerHTML++
      ms.innerHTML = 0
    }else if(s.innerHTML>60){
      min.innerHTML++
      s.innerHTML = 0
    }
  },10)
  running = true
})

stop.addEventListener("click", ()=>{
    clearInterval(interval) 
    running = false
})

reset.addEventListener("click", ()=>{
  min.innerHTML = "00"
  ms.innerHTML = "00"
  s.innerHTML = "00"
  clearInterval(interval)
  running = false
})