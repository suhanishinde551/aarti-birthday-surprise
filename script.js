function start(){
  console.log("START CLICKED");

  // 🎶 play birthday song
  let song = document.getElementById("song");
  if(song){ song.play().catch(()=>alert("Song not supported 😭")); }

  // 🎆 show celebration
  let celebration = document.getElementById("celebration");
  celebration.style.display = "block";

  // 💌 show letter
  document.getElementById("letter").style.display = "block";

  // 🎵 show controls
  document.getElementById("controls").style.display = "block";

  // CLEAR PREVIOUS BALLOONS & CRACKERS
  let balloonsDiv = document.querySelector(".balloons");
  let crackersDiv = document.querySelector(".crackers");
  balloonsDiv.innerHTML = "";
  crackersDiv.innerHTML = "";

  // CREATE BALLOONS at random positions
  for(let i=0;i<10;i++){
    let b = document.createElement("span");
    b.innerText = "🎈";
    b.style.left = Math.random()*90 + "vw";
    b.style.animationDelay = (Math.random()*3) + "s";
    balloonsDiv.appendChild(b);
  }

  // CREATE CRACKERS at random positions
  for(let i=0;i<10;i++){
    let c = document.createElement("span");
    c.innerText = "🎉";
    c.style.left = Math.random()*90 + "vw";
    c.style.animationDelay = (Math.random()*3) + "s";
    crackersDiv.appendChild(c);
  }
}

function closeLetter(){
  document.getElementById("letter").style.display = "none";
}

function playSpecial(){
  let normal = document.getElementById("song");
  let special = document.getElementById("dedicatedSong");

  if(normal){
    normal.pause();
    normal.currentTime = 0;
  }

  if(special){
    special.play().catch(()=>alert("Special song error 😭"));
  }

  // switch letters
  document.getElementById("letter").style.display = "none";
  document.getElementById("specialLetter").style.display = "block";
}

// 💌 close special
function closeSpecial(){
  document.getElementById("specialLetter").style.display = "none";
}

// ⛔ stop all
function stopAll(){
  document.getElementById("song").pause();
  document.getElementById("dedicatedSong").pause();
}

let galleryItems = [
  "photos/15.jpeg",
  "photos/25.jpeg",
  "photos/20.jpeg",
  "photos/22.jpeg",
  "photos/23.jpeg",
  "photos/18.jpeg",
  "videos/5.mp4",   // video
  "videos/7.mp4",   // video
  "videos/8.mp4",    // video
  "videos/6.mp4",    // video
  "videos/4.mp4"    // video
];

let current = 0;

function openGallery(){
  document.getElementById("galleryPopup").style.display="block";
  updateGallery(); // show first item

  // play song only if first item is image
  let firstItem = galleryItems[0];
  if(firstItem.endsWith(".jpeg") || firstItem.endsWith(".jpg") || firstItem.endsWith(".png")){
    let song = document.getElementById("memorySong");
    if(song){
      song.play().catch(()=>alert("Memory song error 😭"));
    }
  }
}

function closeGallery(){
  document.getElementById("galleryPopup").style.display="none";

  let song = document.getElementById("memorySong");
  if(song){
    song.pause();
    song.currentTime = 0;
  }

  // pause any video playing
  let video = document.querySelector("#galleryContent video");
  if(video){
    video.pause();
    video.currentTime = 0;
  }
}

function next(){
  current++;
  if(current >= galleryItems.length) current = 0;
  updateGallery();
}

function prev(){
  current--;
  if(current < 0) current = galleryItems.length - 1;
  updateGallery();
}

function updateGallery(){
  let container = document.getElementById("galleryContent");
  let item = galleryItems[current];
  let memorySong = document.getElementById("memorySong");

  // Stop memory song whenever we show a video
  if(item.endsWith(".mp4") && memorySong){
    memorySong.pause();
    memorySong.currentTime = 0;
  }

  // Clear container and add img/video
  container.innerHTML = "";

  if(item.endsWith(".mp4")){
    let video = document.createElement("video");
    video.src = item;
    video.width = 250;
    video.controls = true;
    video.autoplay = true;
    container.appendChild(video);
  } else {
    let img = document.createElement("img");
    img.src = item;
    img.width = 250;
    container.appendChild(img);
  }
}