


 const startGame = (num) => {
  let firstCard = null;
  let secondCard = null;
  let clickable = true;
  //  контейнер для карточек
  const gameSection = document.querySelector(".game-section__container");
  // таблица с карточками
  const gameTable = document.createElement("div");
  gameTable.classList.add("game-table");
  // массив из карточек в зависимости от количества
  const cardsIcons = createIconsArray(num);
  // массив карточек дублируется
  const duplicatedCardsIcons = duplicateArray(cardsIcons);
  //  карточки перемеиваются
  shuffle(duplicatedCardsIcons);
  console.log(duplicatedCardsIcons);

  gameSection.innerHTML = "";
  const restartBtn = document.createElement("button");
  restartBtn.textContent = "Начать с начала";
  restartBtn.classList.add("restart-btn");
//   restartBtn.addEventListener("click", createGameMenu);
restartBtn.addEventListener("click", function() {
  // Создаем флаг или переменную для отмены
//  setup();
    location.reload();
createGameMenu();
  });
  
  


  duplicatedCardsIcons.forEach((icon) =>
    gameTable.append(createCard("question-circle", icon))
  );
  gameSection.append(gameTable, restartBtn);
  // создана в gameCard.js
  const cards = document.querySelectorAll('.game-card');
  // переворачиваем карты

 cards.forEach((card, index) => card.addEventListener('click', () => {
        if (clickable == true && !card.classList.contains('successfully')) {
            card.classList.add('flip');

            if (firstCard == null) {
                firstCard = index;
            } else {
                if (index != firstCard) {
                    secondCard = index;
                    clickable = false;
                }
            }

            if (firstCard != null && secondCard != null && firstCard != secondCard) {
                if (
                    cards[firstCard].firstElementChild.className ===
                    cards[secondCard].firstElementChild.className
                ) {
                    setTimeout(() => {
                        cards[firstCard].classList.add('success');
                        cards[secondCard].classList.add('success');

                        firstCard = null;
                        secondCard = null;
                        clickable = true;
                    }, 500);
                } else {
                    setTimeout(() => {
                        cards[firstCard].classList.remove('flip');
                        cards[secondCard].classList.remove('flip');

                        firstCard = null;
                        secondCard = null;
                        clickable = true;
                    }, 500);
                }
            }

            if (Array.from(cards).every(card => card.className.includes('flip'))) {
                                onLoad()
               
                               
            }
          }
    }));
  }

