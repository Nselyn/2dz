"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const productSelect = document.getElementById("product");
    const quantityInput = document.getElementById("quantity");
    const calcButton = document.getElementById("calcButton");
    const errorParagraph = document.getElementById("error");
    const resultParagraph = document.getElementById("result");

    calcButton.addEventListener("click", function () {
        const quantityValue = quantityInput.value;
        const digitsOnly = /^[0-9]+$/;

        if (!digitsOnly.test(quantityValue)) {
            errorParagraph.textContent =
                "Ошибка: введите целое неотрицательное число.";
            resultParagraph.textContent = "";
            return;
        }

        const quantity = parseInt(quantityValue, 10);
        const price = parseInt(productSelect.value, 10);
        const total = price * quantity;

        errorParagraph.textContent = "";
        resultParagraph.textContent = "Стоимость заказа: " + total + " руб.";
    });
});
