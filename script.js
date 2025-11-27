"use strict";
const pickNum = document.getElementById("picknum");
const resNum = document.getElementById("result");
const lotterySheetContainer = document.getElementById("lotterySheetContainer");
const tick = new Audio("tap.wav");
const completed = new Audio("completed.wav");
const gifts = [
  "₹100 cash",
  "Toy Car",
  "Chocolate Box",
  "₹500 Cash",
  "SmartPhone Cover",
  "Book",
  "Headphones",
  "₹50",
  "Gift Voucher",
  "Watch",
  "Teddy Bear",
  "Bluetooth Speaker",
  "Movie Ticket",
  "₹200 Cash",
  "Puzzle Game",
  "Perfume",
  "SunGlassess",
  "₹1000 Cash",
  "Board Game",
  "Fitness Band",
  "Digital Clock",
  "LAmp",
  "Shopping Voucher",
  "LAptop Bag",
  "Wireless Mouse",
  "Travel Mug",
  "Notebook set",
  "Gaming Mousepad",
  "₹250 Cash",
  "Key Chain",
  "Water Bottle",
  "Portable Charger",
  "Desk Organizer",
  "Cooking Set",
  "Action Figure",
  "₹300 cash",
  "Travel Pillow",
  "Mini Backpack",
  "Personalized Mug",
  "Gaming Controller",
  "Camera Strap",
  "Toy Robot",
  "₹750 Cash",
  "Sports Equipment",
  "Pen set",
  "Bluetooth Ear buds",
  "Digital Photo Frame",
  "wallet",
  "Backpack",
  "Gift Hamper",
];
var gift;
pickNum.addEventListener("click", function () {
  resNum.textContent = "please Wait..";
  if (gift) {
    document.getElementById(gift + 1).classList.remove("winningBox");
  }

  //   setTimeout(function () {
  //     let randomNum = Math.random() * 50;
  //     let drawNum = Math.floor(randomNum) + 1;
  //     prev = drawNum;
  //     resNum.textContent = `You have got ${drawNum}, and you won ${
  //       gifts[drawNum - 1]
  //     }`;
  //     document.getElementById(drawNum).classList.add("winningBox");
  //   }, 5000);
  // });

  let secondsCount = 0;
  const intervalId = setInterval(function () {
    tick.pause();
    tick.currentTime = 0;
    tick.play();
    secondsCount = secondsCount + 1;
    const randomBox = Math.floor(Math.random() * 50) + 1;
    console.log(randomBox);
    for (let i = 1; i <= 50; i++) {
      if (i === randomBox) {
        document.getElementById(i).classList.add("highlightedBox");
      } else {
        document.getElementById(i).classList.remove("highlightedBox");
      }
    }

    if (secondsCount === 5) {
      let randomNum = Math.random() * 50;
      let drawNum = Math.floor(randomNum) + 1;
      gift = drawNum - 1;
      resNum.textContent = `You have got ${drawNum}, and you won ${
        gifts[drawNum - 1]
      }`;
      document.getElementById(randomBox).classList.remove("highlightedBox");
      document.getElementById(drawNum).classList.add("winningBox");
      completed.pause();
      completed.currentTime = 0;
      completed.play();
      clearInterval(intervalId);
    }
  }, 1000);
});

// forEach
gifts.forEach(function (value, i) {
  const boxElement = `<div class ="box" id=${i + 1}> ${i + 1}.${value} </div>`;

  lotterySheetContainer.insertAdjacentHTML("beforeend", boxElement);
});
