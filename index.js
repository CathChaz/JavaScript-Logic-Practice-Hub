// Declare our variables

const tabLinks = document.querySelectorAll(".tablink");
const tabContents = document.querySelectorAll(".tab_content");
const taskRadios = document.querySelectorAll('input[name="task"]');
const inputModal = document.getElementById("input_overlay");
const resultContainer = document.getElementById("result_container");
const resultModal = document.getElementById("result_overlay");
const inputContainer = document.getElementById("input_container");
const closeInputBtn = document.getElementById("closeInputBtn");
const closeResultBtn = document.getElementById("closeResultBtn");
const inputField = document.getElementById("inputContainer");
const submitBtn = document.getElementById("submitBtn");
const resultText = document.getElementById("result_text");

// Loop through each Tab
// Switch Active Tabs and it's contents

tabLinks.forEach((links) => {
  links.addEventListener("click", () => {
    const targetId = links.dataset.tab;

    tabLinks.forEach((l) => {
      l.classList.remove("is-active");
    });

    tabContents.forEach((c) => {
      c.classList.remove("content-active");
      c.style.display = "none";
    });

    links.classList.add("is-active");

    const activeContent = document.getElementById(targetId);

    if (activeContent) {
      activeContent.classList.add("content-active");
      activeContent.style.display = "flex";
    }
  });
});

// Reset Radio Buttons

function resetRadios() {
  taskRadios.forEach((radio) => {
    radio.checked = false;
  });
}

// Close button

closeInputBtn.addEventListener("click", () => {
  const closeModal = document.getElementById("input_overlay");
  if (closeModal) {
    closeModal.style.display = "none";
    resetRadios();
    inputField.value = "";
  }
});

// Radio Button Calling Modal

taskRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.checked) {
      inputModal.style.display = "flex";
    }
  });
});

// Mapping Tasks to Function the Object Literal

const tasks = {
  ageChecker: (age) => {
    if (age < 18) {
      return "You are a minor.";
    } else if (age >= 18 && age < 65) {
      return "You are an adult.";
    } else {
      return "You are a senior.";
    }
  },

  passwordChecker: (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    } else if (!hasUpperCase) {
      return "Password must contain at least one uppercase letter.";
    } else if (!hasLowerCase) {
      return "Password must contain at least one lowercase letter.";
    } else if (!hasDigit) {
      return "Password must contain at least one digit.";
    } else if (!hasSpecialChar) {
      return "Password must contain at least one special character.";
    } else {
      return "Password is strong.";
    }
  },

  tempConverter: (temperature) => {
    temperature = temperature.trim();

    if (temperature.length === 0) {
      return "Please enter a temperature value.";
    } else if (isNaN(temperature)) {
      return "Please enter a valid number.";
    } else {
      const celsius = parseFloat(temperature);
      const fahrenheit = (celsius * 9) / 5 + 32;

      return celsius + "°C is equal to " + fahrenheit.toFixed(2) + "°F.";
    }
  },

  userNameFormatter: (username) => {
    username = username.trim();
    if (username.length === 0) {
      return "Username cannot be empty.";
    } else if (username.length < 3) {
      return "Username must be at least 3 characters long.";
    } else {
      return (
        "Formatted Username: " +
        username
          .split(" ")
          .map(
            (word) =>
              word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
          )
          .join("")
      );
    }
  },

  gradeCalculator: (score) => {
    score = score.trim();

    if (score.length === 0) {
      return "Please enter a score.";
    } else if (isNaN(score)) {
      return "Please enter a valid number.";
    } else {
      const numericScore = parseFloat(score);

      if (numericScore < 0 || numericScore > 100) {
        return "Score must be between 0 and 100.";
      } else if (numericScore >= 70) {
        return "Grade: A";
      } else if (numericScore >= 60) {
        return "Grade: B";
      } else if (numericScore >= 50) {
        return "Grade: C";
      } else if (numericScore >= 45) {
        return "Grade: D";
      } else if (numericScore >= 40) {
        return "Grade: E";
      } else {
        return "Grade: F";
      }
    }
  },

  vowelCounter: (text) => {
    text = text.trim();

    if (text.length === 0) {
      return "Please enter some text.";
    } else {
      const lowerText = text.toLowerCase();
      let count = 0;

      for (let i = 0; i < lowerText.length; i++) {
        if (
          lowerText[i] === "a" ||
          lowerText[i] === "e" ||
          lowerText[i] === "i" ||
          lowerText[i] === "o" ||
          lowerText[i] === "u"
        ) {
          count++;
        }
      }

      return "Number of vowels: " + count;
    }
  },

  calcFunctions: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter input in the format: number1, number2, operator";
    }

    // Expect input like: "5, 3, +"
    const parts = input.split(",");

    if (parts.length !== 3) {
      return "Invalid input format. Use: number1, number2, operator";
    }

    let num1 = parseFloat(parts[0].trim());
    let num2 = parseFloat(parts[1].trim());
    let operator = parts[2].trim();

    if (isNaN(num1) || isNaN(num2)) {
      return "Please enter valid numbers for number1 and number2.";
    }

    let result;

    if (operator === "+") {
      result = num1 + num2;
    } else if (operator === "-") {
      result = num1 - num2;
    } else if (operator === "*") {
      result = num1 * num2;
    } else if (operator === "/") {
      if (num2 === 0) return "Cannot divide by zero.";
      result = num1 / num2;
    } else {
      return "Operator must be one of +, -, *, /.";
    }

    return `Result: ${result}`;
  },

  minMaxNumbers: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter 5 numbers separated by commas.";
    }

    const numbers = input.split(",").map((num) => parseFloat(num.trim()));

    if (numbers.length !== 5) {
      return "You must enter exactly 5 numbers.";
    }

    for (let i = 0; i < numbers.length; i++) {
      if (isNaN(numbers[i])) {
        return "All entries must be valid numbers.";
      }
    }

    const min = Math.min(...numbers);
    const max = Math.max(...numbers);

    return `Minimum: ${min}, Maximum: ${max}`;
  },

  factCalculators: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter a number.";
    }

    const num = parseInt(input);

    if (isNaN(num)) {
      return "Please enter a valid number.";
    }

    if (num < 0) {
      return "Factorial is not defined for negative numbers.";
    }

    let factorial = 1;
    for (let i = 1; i <= num; i++) {
      factorial *= i;
    }

    return `Factorial of ${num} is ${factorial}`;
  },
  revStringFunctions: (text) => {
    text = text.trim();

    if (text.length === 0) {
      return "Please enter some text to reverse.";
    }

    // Split text into characters, reverse array, join back
    const reversed = text.split("").reverse().join("");

    return `Reversed text: ${reversed}`;
  },
  intCalculator: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter Principal, Rate, and Time separated by commas.";
    }

    const parts = input.split(",").map((p) => p.trim());

    if (parts.length !== 3) {
      return "Invalid input format. Use: Principal, Rate, Time";
    }

    const principal = parseFloat(parts[0]);
    const rate = parseFloat(parts[1]);
    const time = parseFloat(parts[2]);

    if (isNaN(principal) || isNaN(rate) || isNaN(time)) {
      return "Please enter valid numbers for Principal, Rate, and Time.";
    }

    if (principal < 0 || rate < 0 || time < 0) {
      return "Values cannot be negative.";
    }

    const interest = (principal * rate * time) / 100;

    return `Simple Interest is: ${interest.toFixed(2)}`;
  },

  bmiCalculator: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter Weight (kg) and Height (m) separated by a comma.";
    }

    const parts = input.split(",").map((p) => p.trim());

    if (parts.length !== 2) {
      return "Invalid input format. Use: Weight, Height";
    }

    const weight = parseFloat(parts[0]);
    const height = parseFloat(parts[1]);

    if (isNaN(weight) || isNaN(height)) {
      return "Please enter valid numbers for Weight and Height.";
    }

    if (weight <= 0 || height <= 0) {
      return "Weight and Height must be positive numbers.";
    }

    const bmi = weight / (height * height);
    let category = "";

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi < 24.9) {
      category = "Normal weight";
    } else if (bmi < 29.9) {
      category = "Overweight";
    } else {
      category = "Obese";
    }

    return `BMI: ${bmi.toFixed(2)} (${category})`;
  },

  messageGenerator: (name) => {
    name = name.trim();
    if (name.length === 0) {
      return "Please enter a name.";
    } else {
      const formattedName =
        name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
      return "Hello " + formattedName + "! Have a great day!";
    }
  },
  sumNumbers: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter numbers separated by commas.";
    }

    const numbers = input.split(",").map((n) => parseFloat(n.trim()));

    if (numbers.some((n) => isNaN(n))) {
      return "All entries must be valid numbers.";
    }

    const sum = numbers.reduce((total, num) => total + num, 0);

    return `Sum of numbers: ${sum}`;
  },
  scoreCalculator: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter scores separated by commas.";
    }

    const scores = input.split(",").map((n) => parseFloat(n.trim()));

    if (scores.some((n) => isNaN(n))) {
      return "All entries must be valid numbers.";
    }

    const sum = scores.reduce((total, num) => total + num, 0);
    const average = sum / scores.length;

    return `Average score: ${average.toFixed(2)}`;
  },
  largeArray: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter numbers separated by commas.";
    }

    const numbers = input.split(",").map((n) => parseFloat(n.trim()));

    if (numbers.some((n) => isNaN(n))) {
      return "All entries must be valid numbers.";
    }

    const max = Math.max(...numbers);

    return `Largest number: ${max}`;
  },
  dupArrays: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter values separated by commas.";
    }

    const items = input.split(",").map((item) => item.trim());

    // Remove duplicates using Set
    const uniqueItems = [...new Set(items)];

    return `Array without duplicates: ${uniqueItems.join(", ")}`;
  },
  ascDescOrder: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return 'Please enter numbers followed by "asc" or "desc", separated by commas.';
    }

    const parts = input.split(",").map((p) => p.trim());

    if (parts.length < 2) {
      return "You must include numbers and sorting order (asc or desc).";
    }

    // Extract sorting order (last item)
    const order = parts[parts.length - 1].toLowerCase();
    const numberStrings = parts.slice(0, -1);

    if (order !== "asc" && order !== "desc") {
      return 'Sorting order must be "asc" or "desc".';
    }

    // Convert numbers
    const numbers = numberStrings.map((n) => parseFloat(n));

    if (numbers.some((n) => isNaN(n))) {
      return "All entries before the order must be valid numbers.";
    }

    // Sort numbers
    numbers.sort((a, b) => (order === "asc" ? a - b : b - a));

    return `Sorted numbers (${order}): ${numbers.join(", ")}`;
  },
  valueArrays: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter array values followed by the value to count, separated by commas.";
    }

    const parts = input.split(",").map((p) => p.trim());

    if (parts.length < 2) {
      return "You must include array values and the value to count.";
    }

    // The value to count is the last item
    const valueToCount = parts[parts.length - 1];
    const arrayValues = parts.slice(0, -1);

    // Count occurrences
    const count = arrayValues.filter((item) => item === valueToCount).length;

    return `The value "${valueToCount}" appears ${count} time(s) in the array.`;
  },
  evenNumbers: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter numbers separated by commas.";
    }

    const numbers = input.split(",").map((n) => parseInt(n.trim()));

    if (numbers.some((n) => isNaN(n))) {
      return "All entries must be valid numbers.";
    }

    const evens = numbers.filter((n) => n % 2 === 0);

    if (evens.length === 0) {
      return "No even numbers found in the array.";
    }

    return `Even numbers: ${evens.join(", ")}`;
  },
  twoArrays: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return 'Please enter two arrays separated by "|".';
    }

    const parts = input.split("|").map((p) => p.trim());

    if (parts.length !== 2) {
      return 'You must enter exactly two arrays separated by "|".';
    }

    const array1 = parts[0].split(",").map((item) => item.trim());
    const array2 = parts[1].split(",").map((item) => item.trim());

    const mergedArray = [...array1, ...array2];

    return `Merged array: ${mergedArray.join(", ")}`;
  },
  loginSimulator: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter username and password, separated by a comma.";
    }

    const parts = input.split(",").map((p) => p.trim());

    if (parts.length !== 2) {
      return "Please enter both username and password, separated by a comma.";
    }

    let [username, password] = parts;

    // Convert username to lowercase to avoid capitalization mismatch
    username = username.toLowerCase();

    // Predefined credentials
    const validUsername = "admin";
    const validPassword = "Password123!";

    if (username === validUsername && password === validPassword) {
      return `Login successful! Welcome, ${username}.`;
    } else {
      return "Login failed. Invalid username or password.";
    }
  },
  numIdentifier: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter numbers separated by commas.";
    }

    const numbers = input.split(",").map((n) => parseInt(n.trim()));

    if (numbers.some((n) => isNaN(n))) {
      return "All entries must be valid numbers.";
    }

    // Identify each number as odd or even
    const results = numbers.map(
      (n) => `${n} is ${n % 2 === 0 ? "even" : "odd"}`,
    );

    return results.join(", ");
  },

  leapYearChecker: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter a year.";
    }

    const year = parseInt(input);

    if (isNaN(year)) {
      return "Please enter a valid year.";
    }

    // Leap year logic
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
      return `${year} is a leap year.`;
    } else {
      return `${year} is not a leap year.`;
    }
  },

  eliChecker: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter your age.";
    }

    const age = parseInt(input);

    if (isNaN(age)) {
      return "Please enter a valid number.";
    }

    if (age < 0) {
      return "Age cannot be negative.";
    }

    if (age >= 18) {
      return "You are eligible to vote.";
    } else {
      return "You are not eligible to vote.";
    }
  },

  ageGrade: (input) => {
    input = input.trim();

    if (input.length === 0) {
      return "Please enter name, age and grade separated by commas.";
    }

    const parts = input.split(",").map((p) => p.trim());

    if (parts.length !== 3) {
      return "Please enter exactly 3 values: name, age, grade.";
    }

    const name = parts[0];
    const age = parseInt(parts[1]);
    const grade = parts[2];

    if (name.length === 0) {
      return "Name cannot be empty.";
    }

    if (isNaN(age)) {
      return "Age must be a valid number.";
    }

    if (age < 0) {
      return "Age cannot be negative.";
    }

    if (grade.length === 0) {
      return "Grade cannot be empty.";
    }

    // Create the student object
    const student = {
      name: name,
      age: age,
      grade: grade.toUpperCase(),
    };

    return `Student Created → Name: ${student.name}, Age: ${student.age}, Grade: ${student.grade}`;
  },

  discountCalculator: (input) => {
    const parts = input.split(",");

    if (parts.length !== 2) {
      return "Enter values in this format: Price, DiscountPercentage";
    }

    const price = parseFloat(parts[0].trim());
    const discount = parseFloat(parts[1].trim());

    if (isNaN(price) || isNaN(discount)) {
      return "Both price and discount must be numbers.";
    } else if (price <= 0) {
      return "Price must be greater than 0.";
    } else if (discount < 0 || discount > 100) {
      return "Discount must be between 0 and 100.";
    } else {
      const discountAmount = (price * discount) / 100;
      const finalPrice = price - discountAmount;

      return `Original Price: ${price}
Discount: ${discount}%
You Save: ${discountAmount}
Final Price: ${finalPrice}`;
    }
  },
};

// Submit button

submitBtn.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent page reload

  const checkedRadio = document.querySelector('input[name="task"]:checked');

  if (!checkedRadio) {
    resultText.textContent = "Please select a task.";
    resultModal.style.display = "flex";
    return;
  }

  const selectedTask = checkedRadio.value;
  const userInput = inputField.value;

  let result;

  if (selectedTask === "ageChecker") {
    result = tasks.ageChecker(userInput);
  } else if (selectedTask === "passwordChecker") {
    result = tasks.passwordChecker(userInput);
  } else if (selectedTask === "userNameFormatter") {
    result = tasks.userNameFormatter(userInput);
  } else if (selectedTask === "messageGenerator") {
    result = tasks.messageGenerator(userInput);
  } else if (selectedTask === "tempConverter") {
    result = tasks.tempConverter(userInput);
  } else if (selectedTask === "gradeCalculator") {
    result = tasks.gradeCalculator(userInput);
  } else if (selectedTask === "vowelCounter") {
    result = tasks.vowelCounter(userInput);
  } else if (selectedTask === "calcFunctions") {
    result = tasks.calcFunctions(userInput);
  } else if (selectedTask === "minMaxNumbers") {
    result = tasks.minMaxNumbers(userInput);
  } else if (selectedTask === "factCalculators") {
    result = tasks.factCalculators(userInput);
  } else if (selectedTask === "revStringFunctions") {
    result = tasks.revStringFunctions(userInput);
  } else if (selectedTask === "intCalculator") {
    result = tasks.intCalculator(userInput);
  } else if (selectedTask === "bmiCalculator") {
    result = tasks.bmiCalculator(userInput);
  } else if (selectedTask === "sumNumbers") {
    result = tasks.sumNumbers(userInput);
  } else if (selectedTask === "scoreCalculator") {
    result = tasks.scoreCalculator(userInput);
  } else if (selectedTask === "largeArray") {
    result = tasks.largeArray(userInput);
  } else if (selectedTask === "dupArrays") {
    result = tasks.dupArrays(userInput);
  } else if (selectedTask === "ascDescOrder") {
    result = tasks.ascDescOrder(userInput);
  } else if (selectedTask === "valueArrays") {
    result = tasks.valueArrays(userInput);
  } else if (selectedTask === "evenNumbers") {
    result = tasks.evenNumbers(userInput);
  } else if (selectedTask === "twoArrays") {
    result = tasks.twoArrays(userInput);
  } else if (selectedTask === "loginSimulator") {
    result = tasks.loginSimulator(userInput);
  } else if (selectedTask === "numIdentifier") {
    result = tasks.numIdentifier(userInput);
  } else if (selectedTask === "leapYearChecker") {
    result = tasks.leapYearChecker(userInput);
  } else if (selectedTask === "eliChecker") {
    result = tasks.eliChecker(userInput);
  } else if (selectedTask === "ageGrade") {
    result = tasks.ageGrade(userInput);
  } else if (selectedTask === "discountCalculator") {
    result = tasks.discountCalculator(userInput);
  }

  inputModal.style.display = "none";
  resultText.textContent = result;
  resultModal.style.display = "flex";
});

// Close result modal

closeResultBtn.addEventListener("click", () => {
  resultModal.style.display = "none";
  resetRadios();
  inputField.value = "";
});
