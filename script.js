const openBtn = document.getElementById("openCard");
const closeBtn = document.getElementById("closeCard");
const card = document.getElementById("birthdayCard");

openBtn.addEventListener("click", () => {
  card.style.display = "block";
});

closeBtn.addEventListener("click", () => {
  card.style.display = "none";
});
