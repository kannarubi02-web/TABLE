let video = document.getElementById("video")

let timer = null
let timeLeft = 0
let isPausedUsed = false
let isTimerRunning = false

// CAMERA
async function startCamera(){
try{
const stream = await navigator.mediaDevices.getUserMedia({video:true})
video.srcObject = stream
}catch{
alert("Allow camera permission!")
}
}

// ANALYZE
function analyze(){

if(isTimerRunning){
alert("Finish this session first ⛔")
return
}

let emotions = ["Happy","Neutral","Stressed"]
let emotion = emotions[Math.floor(Math.random()*3)]

document.getElementById("emotion").innerText =
"Emotion: " + emotion

calculateLevels(emotion)

}

// CALCULATE
function calculateLevels(emotion){

let stress, energy, focus, duration

if(emotion==="Happy"){
stress="Low"
energy="High"
focus="High"
duration = 30
}
else if(emotion==="Neutral"){
stress="Medium"
energy="Medium"
focus="Medium"
duration = 20
}
else{
stress="High"
energy="Low"
focus="Low"
duration = 10
}

document.getElementById("stress").innerText = stress
document.getElementById("energy").innerText = energy
document.getElementById("focus").innerText = focus

startStudyTimer(duration)

}

// START TIMER
function startStudyTimer(minutes){

clearInterval(timer)

timeLeft = minutes * 60
isPausedUsed = false
isTimerRunning = true

document.getElementById("pauseBtn").disabled = false

timer = setInterval(updateTimer,1000)

}

// UPDATE TIMER
function updateTimer(){

if(timeLeft <= 0){
clearInterval(timer)
isTimerRunning = false
document.getElementById("studyPlan").innerText = "Session Completed ✅"
return
}

timeLeft--

let min = Math.floor(timeLeft/60)
let sec = timeLeft % 60

document.getElementById("studyPlan").innerText =
"Time Left: " + min + ":" + (sec<10?"0"+sec:sec)

}

// PAUSE
function pauseTimer(){

// 🔥 FIRST CHECK THIS (IMPORTANT)
if(isPausedUsed){
alert("You have already paused ❌")
return
}

// Timer running illa na ignore
if(!isTimerRunning){
return
}

// First time pause
isPausedUsed = true

clearInterval(timer)

document.getElementById("pauseBtn").disabled = true

alert("Paused for 5 minutes ⏸️")

setTimeout(()=>{
if(timeLeft > 0){
timer = setInterval(updateTimer,1000)
alert("Resume ▶️")
}
}, 5* 60 * 1000)

}