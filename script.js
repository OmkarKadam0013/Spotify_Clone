const URL = "http://127.0.0.1:3000/songs/";
let play = document.querySelector("#play");
let pause = document.getElementById("pause");
let onesong = document.querySelector(".onesong");
let currentsong = new Audio();
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}

const getSong = async() => {
    const response = await fetch(URL);
    const data = await response.text();
    let div = document.createElement("div");
    div.innerHTML = data;
    let as = div.getElementsByTagName("a");
    let songs = [];
    for(let i = 0; i<as.length;i++){
        const element = as[i];
        if(as[i].href.endsWith(".mp3")){
            songs.push(as[i].href.split("/songs/")[1]);
        }
    }
    return songs
}
const playsong = (track) =>{
    console.log(track);
    //let audio = new Audio("/songs/"+track);
    currentsong.src = "/songs/" + track;
        currentsong.play();
        document.querySelector(".songname").innerHTML = track;
        document.querySelector(".timing").innerHTML = "00:00/00:00";
        play.src = "pause.svg";
        

    }
    

async function main(){
    let songs = await getSong();
    let card = document.querySelector(".playcard ul");
    let songUL = card.getElementsByTagName("li")[0];
    for(let i = 0 ; i<songs.length;i++){
       songUL.innerHTML = songUL.innerHTML + `<li>
       <div class="onesong flex justify align">
       <svg class="invert" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path d="M499.1 6.3c8.1 6 12.9 15.6 12.9 25.7v72V368c0 44.2-43 80-96 80s-96-35.8-96-80s43-80 96-80c11.2 0 22 1.6 32 4.6V147L192 223.8V432c0 44.2-43 80-96 80s-96-35.8-96-80s43-80 96-80c11.2 0 22 1.6 32 4.6V200 128c0-14.1 9.3-26.6 22.8-30.7l320-96c9.7-2.9 20.2-1.1 28.3 5z"/></svg>
       <div> ${songs[i].replaceAll("%20"," ")}</div>
       <svg class="invert" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"/></svg>
   </div> </li>`;
    }
    let x = document.querySelectorAll(".playcard li");
   for(let i = 1;i<x.length;i++){
    x[i].addEventListener("click",(e)=>{
        playsong(x[i].innerText);
    })
   }
   play.addEventListener("click",()=>{
        if(currentsong.paused){
            currentsong.play();
            play.src = "pause.svg"; 
        }
        else{
            currentsong.pause();
            play.src = "play.svg";
        }
   })
   currentsong.addEventListener("timeupdate",()=>{
    console.log(currentsong.currentTime,currentsong.duration);
    console.log(secondsToMinutesSeconds(currentsong.currentTime));
    document.querySelector(".timing").innerHTML = `${secondsToMinutesSeconds(currentsong.currentTime)}/${secondsToMinutesSeconds(currentsong.duration)}`;
   })

};
    


main()