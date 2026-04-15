// started by picking out constants
const generatedPasswordDisplay = document.querySelector(
  "[data-passwordDisplay]",
);
const copyButton = document.querySelector("[data-copy]");
const slider = document.querySelector("[data-lengthSlider]");
const lengthLabel = document.querySelector("[data-lengthNumber]");
const upperCheckbox = document.getElementById("upper");
const lowerCheckbox = document.getElementById("lower");
const numberCheckbox = document.getElementById("number");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.querySelector(".generateBtn");
const strengthMeterText = document.querySelector(".meter");
const stapleWeak = document.getElementById("weak");
const stapleMedium1 = document.getElementById("medium");
const stapleMedium2 = document.getElementById("strong");
const stapleGreat = document.getElementById("veryStrong");

let copyPW;

window.addEventListener("load", function () {
  generatedPasswordDisplay.textContent = "Password";
  lengthLabel.textContent = slider.value;
  updateSliderColor();
});

function updateSliderColor() {
  const percent =
    ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.background = `linear-gradient(to right, #A638F6 0%, #A638F6 ${percent}%, #16111A ${percent}%, #16111A 100%)`;
  lengthLabel.textContent = slider.value;
}
slider.addEventListener("input", updateSliderColor);

generateBtn.addEventListener("click", generatePassword);

function generatePassword() {
  const length = parseInt(slider.value);
  const useUppercase = upperCheckbox.checked;
  const useLowercase = lowerCheckbox.checked;
  const useNumbers = numberCheckbox.checked;
  const useSymbols = symbolsCheckbox.checked;

  if (!useUppercase && !useLowercase && !useNumbers && !useSymbols) {
    alert("You have to check at least one box to generate a password");
    return;
  }

  const charset = generateCharset(
    useUppercase,
    useLowercase,
    useNumbers,
    useSymbols,
  );
  const password = generateRandomPassword(length, charset);

  generatedPasswordDisplay.textContent = password;
  copyPW = password;

  updateStrengthMeter(
    length,
    useUppercase,
    useLowercase,
    useNumbers,
    useSymbols,
  );
}

function generateCharset(uppercase, lowercase, numbers, symbols) {
  let charset = "";
  if (uppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lowercase) charset += "abcdefghijklmnopqrstuvwxyz";
  if (numbers) charset += "0123456789";
  if (symbols) charset += "!@#$%^&*()_+";
  return charset;
}

function generateRandomPassword(length, charset) {
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
}

function updateStrengthMeter(length, upper, lower, number, symbol) {
  const typesChecked = [upper, lower, number, symbol].filter(Boolean).length;

  const allStaples = [stapleWeak, stapleMedium1, stapleMedium2, stapleGreat];
  allStaples.forEach((staple) => {
    staple.style.backgroundColor = "#A638F6";
    staple.style.borderColor = "#ffffff";
  });

  if (typesChecked === 0) {
    strengthMeterText.textContent = "NO BOX CHECKED";
    return;
  }

  if (length >= 12 && typesChecked === 4) {
    allStaples.forEach((s) => {
      s.style.backgroundColor = "#4ABEA0";
      s.style.borderColor = "#4ABEA0";
    });
    strengthMeterText.textContent = "Perfect";
  } else if (length >= 10 && typesChecked >= 3) {
    stapleWeak.style.backgroundColor = "#FFA257";
    stapleMedium1.style.backgroundColor = "#FFA257";
    stapleMedium2.style.backgroundColor = "#FFA257";
    [stapleWeak, stapleMedium1, stapleMedium2].forEach(
      (s) => (s.style.borderColor = "#FFA257"),
    );
    strengthMeterText.textContent = "STRONG";
  } else if (length >= 8 && typesChecked >= 2) {
    stapleWeak.style.backgroundColor = "#FFA257";
    stapleMedium1.style.backgroundColor = "#FFA257";
    [stapleWeak, stapleMedium1].forEach(
      (s) => (s.style.borderColor = "#FFA257"),
    );
    strengthMeterText.textContent = "MEDIUM";
  } else {
    stapleWeak.style.backgroundColor = "#FFA257";
    stapleWeak.style.borderColor = "#FFA257";
    strengthMeterText.textContent = "WEAK";
  }
}

copyButton.addEventListener("click", () => {
  if (copyPW !== undefined) {
    navigator.clipboard.writeText(copyPW);
    showCopyFeedback();
  }
});

function showCopyFeedback() {
  let feedback = document.getElementById("copyFeedback");
  if (!feedback) {
    feedback = document.createElement("p");
    feedback.id = "copyFeedback";
    feedback.textContent = "Copied!";
    feedback.style.cssText =
      "color: lightgreen; margin-top: 5px; text-align: center;";
    copyButton.parentElement.appendChild(feedback);
  }

  feedback.style.display = "block";
  setTimeout(() => {
    feedback.style.display = "none";
  }, 2000);
}
