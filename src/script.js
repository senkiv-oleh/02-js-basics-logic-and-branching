
// Завдання 2.1. Перетворення у булеве значення
function toBoolean(value) {
  return Boolean(value); // Перетворюємо значення на true або false
}

// Завдання 2.2. Перетворення у число
function toNumberOrZero(value) {
  let num = Number(value); // Перетворюємо значення на число

  if (Number.isNaN(num)) {
    return 0; // Якщо не число, повертаємо 0
  }

  return num;
}

// Завдання 2.3. Перевірка на хибне значення
function isFalsy(value) {
  return !value; // Заперечення значення
}

// Завдання 2.4. Значення за замовчуванням
function getFallback(value, defaultValue) {
  return value ?? defaultValue; // Заміна null або undefined
}

// Завдання 2.5. Визначення категорії числа
function checkNumberCategory(num) {
  if (typeof num !== "number" || Number.isNaN(num)) {
    return "invalid"; // Некоректне значення
  }

  if (num === 0) {
    return "zero";
  }

  if (num < 0) {
    return "negative";
  }

  if (num % 2 === 0) {
    return "positive_even"; // Додатне парне
  }

  return "positive_odd"; // Додатне непарне
}

// Завдання 2.6. Назва дня тижня
function getDayName(day) {
  switch (day) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    case 7: return "Sunday";
    default: return "Invalid day"; // Неправильний номер
  }
}

// Завдання 2.7. Перевірка високосного року
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0)
    || year % 400 === 0;
}

// Завдання 2.8. Визначення оцінки
function getGrade(score) {
  if (typeof score !== "number" || Number.isNaN(score)
      || score < 0 || score > 100) {
    return "Invalid score";
  }

  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// Завдання 2.9. Розрахунок ціни зі знижкою
function calculateDiscount(isVIP, totalAmount) {
  let discount = 0; // Початкова знижка

  if (isVIP === true) {
    if (totalAmount >= 100) {
      discount = 0.2; // Знижка 20%
    } else {
      discount = 0.1; // Знижка 10%
    }
  } else if (totalAmount >= 200) {
    discount = 0.1;
  }

  return totalAmount * (1 - discount);
}

// Завдання 2.10. Команда світлофора
function getTrafficSignal(color) {
  if (typeof color !== "string") {
    return "UNKNOWN";
  }

  // Перетворюємо колір на малі літери
  switch (color.toLowerCase()) {
    case "red": return "STOP";
    case "yellow": return "READY";
    case "green": return "GO";
    default: return "UNKNOWN";
  }
}

// Завдання 2.11. Допуск до перегляду фільму
function canAccessMovie(age, hasParent, isRestricted) {
  if (isRestricted === false) {
    return true; // Фільм без обмежень
  }

  // Перевіряємо вік та наявність батьків
  return age >= 18 || (age >= 13 && hasParent === true);
}

// Завдання 2.12. Визначення пори року
function getSeason(month) {
  switch (month) {
    case 12:
    case 1:
    case 2:
      return "Winter";

    case 3:
    case 4:
    case 5:
      return "Spring";

    case 6:
    case 7:
    case 8:
      return "Summer";

    case 9:
    case 10:
    case 11:
      return "Autumn";

    default:
      return "Invalid month";
  }
}

// Завдання 2.13. Простий калькулятор
function simpleCalculator(a, b, operation) {
  switch (operation) {
    case "+":
      return a + b; // Додавання

    case "-":
      return a - b; // Віднімання

    case "*":
      return a * b; // Множення

    case "/":
      if (b === 0) {
        return "Error: Division by zero";
      }
      return a / b; // Ділення

    default:
      return "Error: Invalid operation";
  }
}

// Завдання 2.14. Форматування ціни
function formatPrice(price, currency) {
  if (typeof price !== "number" || Number.isNaN(price)
      || price < 0) {
    return "Invalid price";
  }

  // Якщо валюту не вказано, використовуємо долар
  if (currency === undefined || currency === "") {
    currency = "$";
  }

  return currency + price;
}

// Завдання 2.15. Порівняння значень
function checkEqualityType(a, b) {
  if (a === b) {
    return "strict"; // Однакові значення і типи
  } else if (a == b) {
    return "loose"; // Рівність із перетворенням типів
  } else {
    return "none"; // Значення не рівні
  }
}

// Експорт функцій для автоматичних тестів
module.exports = {
  toBoolean,
  toNumberOrZero,
  isFalsy,
  getFallback,
  checkNumberCategory,
  getDayName,
  isLeapYear,
  getGrade,
  calculateDiscount,
  getTrafficSignal,
  canAccessMovie,
  getSeason,
  simpleCalculator,
  formatPrice,
  checkEqualityType
};

