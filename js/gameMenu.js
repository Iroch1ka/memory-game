
 const createGameMenu = () => {
  const title = document.createElement("h2");
  title.textContent = "Выбор сложности";
  title.classList.add("menu-title");
  const gameSection = document.querySelector(".game-section__container");
  gameSection.innerHTML = "";

  const createNumberBtn = (num) => {
    const button = document.createElement("button");
    button.classList.add("menu-btn");
    button.textContent = `${num} карт`;
    // при клике на кропку запускается startGame
    button.addEventListener("click", () => {
      startGame(num);
    });
    return button;
  };
  gameSection.append(
    title,
    createNumberBtn(10),
    createNumberBtn(12),
    createNumberBtn(14),
    createNumberBtn(16)
  );
};
