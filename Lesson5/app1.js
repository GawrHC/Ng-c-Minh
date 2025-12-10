const card = document.getElementById("card");
const cardImg = document.getElementById("card-img");

let isFlipped = false;

card.addEventListener("click", () => {
  if (!isFlipped) {
    cardImg.src = "images/bird.png"; // ảnh khi lật
    card.classList.add("flipped");
  } else {
    cardImg.src = "images/back.png"; // ảnh mặt sau
    card.classList.remove("flipped");
  }

  isFlipped = !isFlipped;
});
