<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Калькулятор стоимости заказа</title>
  <script src="script.js" defer></script>
</head>
<body>
  <h1>Калькулятор стоимости заказа</h1>

  <form>
    <p>
      <label for="product">Товар:</label>
      <select id="product">
        <option value="100">Товар A — 100 руб.</option>
        <option value="250">Товар B — 250 руб.</option>
        <option value="500">Товар C — 500 руб.</option>
      </select>
    </p>

    <p>
      <label for="quantity">Количество:</label>
      <input type="text" id="quantity">
    </p>

    <p>
      <button type="button" id="calcButton">Рассчитать</button>
    </p>
  </form>

  <p id="error"></p>
  <p id="result"></p>
</body>
</html>