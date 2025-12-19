var main = document.querySelector("main");
var page = document.querySelector("page");
var allreels = document.querySelector(".allreels");
var reel = document.querySelector(".reel");
var like = document.querySelector(".like");
var chat = document.querySelector(".chat");
var share = document.querySelector(".share");

var arrlocal = [
  {
    video: "video1.mp4",
    image:
      "https://images.pexels.com/photos/34894148/pexels-photo-34894148.jpeg",
    user: "Alex Rivera",
    description: "Skateboard skill on fire in arena . Absoulute talented man",
    like: 1200,
    comment: 500,
    share: 434,
    islike: false,
    isfollow: false,
    ismuted: false,
  },
  {
    video: "video2.mp4",
    image: "https://images.pexels.com/photos/3926043/pexels-photo-3926043.jpeg",
    user: "Sarah Chen",
    description: "Morning coffee ritual with ocean waves in background",
    like: 8900,
    comment: 123,
    share: 324,
    islike: false,
    isfollow: false,
    ismuted: false,
  },
  {
    video: "video3.mp4",
    image: "https://images.pexels.com/photos/459301/pexels-photo-459301.jpeg",
    user: "Mike Johnson",
    description: "Street food adventure in Tokyo night markets",
    like: 2102,
    comment: 244,
    share: 394,
    islike: false,
    isfollow: false,
    ismuted: false,
  },
  {
    video: "video4.mp4",
    image: "https://images.pexels.com/photos/267586/pexels-photo-267586.jpeg",
    user: "Emma Patel",
    description: "Yoga flow at sunrise on tropical beach paradise",
    like: 2138,
    comment: 433,
    share: 234,
    islike: false,
    isfollow: false,
    ismuted: false,
  },
  {
    video: "video5.mp4",
    image: "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg",
    user: "Carlos Lopez",
    description: "Urban skateboarding tricks through city streets",
    like: 2432,
    comment: 324,
    share: 234,
    islike: false,
    isfollow: false,
    ismuted: false,
  },
  {
    video: "video1.mp4",
    image: "https://images.pexels.com/photos/208512/pexels-photo-208512.jpeg",
    user: "Lily Kim",
    description: "Cat playing with yarn in cozy living room",
    like: 3244,
    comment: 344,
    share: 234,
    islike: false,
    isfollow: false,
    ismuted: false,
  },
];
arr = JSON.parse(localStorage.getItem("Key")) || arrlocal;
localStorage.setItem("Key", JSON.stringify(arr));

function addData() {
  arr = JSON.parse(localStorage.getItem("Key"));
  var reel = "";
  arr.forEach(function (elem, idx) {
    reel += `<div class="reel">
                <video autoplay ${elem.ismuted ? "muted" : ""} 
  ${!elem.ismuted ? "controls" : ""} loop src="./${elem.video}"></video>
                <div class="bottom">
                    <div class="user">
                        <img src="${elem.image}" alt="">
                        <h3>${elem.user}</h3>
                        <button id="${idx}" class="follow">${
      elem.isfollow ? "Following" : "Follow"
    }</button>
                    </div>
                    <p>${elem.description}</p>
                </div>
                <div class="right">
                    <div id="${idx}" class="like btn">
                        <i class=${
                          elem.islike ? "ri-heart-fill" : "ri-heart-line"
                        } style=${
      elem.islike ? "color:red;" : "color:white;"
    }></i>
                        <h5>${elem.like}</h5>
                    </div>
                    <div id="${idx}" class="chat btn">
                        <i class="ri-chat-1-line"></i>
                        <h5>${elem.comment}</h5>
                    </div>
                    <div id="${idx}" class="share btn">
                        <i class="ri-share-line"></i>
                        <h5>${elem.share}</h5>
                    </div>
                    <div id="${idx}" class="mute btn">
                    <i class=${elem.ismuted? "ri-volume-mute-fill":"ri-volume-up-line"}></i>
                    </div>
                    <div class="btn">
                        <i class="ri-more-2-fill"></i>
                    </div>
                </div>
            </div>`;
  });
  allreels.innerHTML = reel;
}

addData();

allreels.addEventListener("click", function (dets) {
  let selector = arr[dets.target.id];

  if (dets.target.className == "like btn") {
    if (selector.islike) {
      selector.like--;
      selector.islike = false;
      localStorage.setItem("Key", JSON.stringify(arr) || []);
      addData();
    } else {
      selector.like++;
      selector.islike = true;
      localStorage.setItem("Key", JSON.stringify(arr) || []);
      addData();
    }
  }

  console.log(dets);

  if (dets.target.className == "follow") {
    if (selector.isfollow) {
      selector.isfollow = false;
      localStorage.setItem("Key", JSON.stringify(arr) || []);

      addData();
    } else {
      selector.isfollow = true;
      localStorage.setItem("Key", JSON.stringify(arr) || []);
      addData();
    }
  }

  
  if (dets.target.className == "mute btn") {
    if (selector.ismuted) {
        console.log("false kardiya")
      selector.ismuted = false;
      localStorage.setItem("Key", JSON.stringify(arr) || []);

      addData();
    } else {
      selector.ismuted = true;
      localStorage.setItem("Key", JSON.stringify(arr) || []);
      addData();
    }
  }
});
