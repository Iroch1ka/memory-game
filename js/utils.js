// дублируем массив иконок
 const duplicateArray = (arr) => arr.concat(arr);
// перемешиваем массив иконок
 const shuffle = (array) => array.sort(() => Math.random() - 0.5);
// создаем массив иконок
  const createIconsArray = (num) => {
    let cardsIcons = [
      "star",
      "cloud",
      "truck",
      "house",
      "heart",
      "gift",
      "face-smile",
      "basketball-ball",
    ];

    switch (num) {
        case 10:
            return cardsIcons.slice(0, 5);
        case 12:
            return cardsIcons.slice(0, 6);
        case 14:
            return cardsIcons.slice(0, 7);
        case 16:
            return cardsIcons;
        default:
            break;
    }
}
