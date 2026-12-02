// defining satLevel-output for satLevel slider in forms
const satLevel = document.getElementById("satisfaction-level");
// defining satLevel slider in forms
const satLevelInput = document.getElementById("satisfaction");
//
const required = document.querySelectorAll(".required");
//
const hidden = document.getElementById("hiddenFB");
//
const satFB_msg = document.getElementById("satisfaction-feedback-message");
// EventListeners
satLevelInput.addEventListener("input", () => {
  let array = [
    "Despised it",
    "Hated it",
    "Bad",
    "Meh, it's ok",
    "Berry good",
    "Eggcellent",
  ];
  satLevel.textContent = array[satLevelInput.value];
  if (satLevelInput.value > 3 || satLevelInput.value < 3) {
    hidden.style.display = "inline";
    required.forEach((x) => {
      x.setAttribute("required", "required");
    });
  } else {
    hidden.style.display = "none";
    required.forEach((x) => {
      x.removeAttribute("required");
    });
  }
  if (satLevelInput.value > 3) {
    satFB_msg.textContent = "What did you like about it?";
  } else {
    satFB_msg.textContent = "What did you dislike about it";
  }
});

const suggestions = document.getElementById("suggestions");
const other = document.getElementById("Others_option");
suggestions.addEventListener("input", () => {
  if (suggestions.value != "Others") {
    other.style.display = "none";
  } else {
    other.style.display = "block";
  }
});

const form = document.getElementById("feedback-form");

// Others option radio
const otherOptionParent = document.getElementById("Others_option_parent");
const OtherRadio = document.getElementById("radioOther");
const otherOptionR = document.getElementById("Others_option_r");

const radioChecker = document.querySelectorAll('input[name="improve"]');

radioChecker.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.value == "Other") {
      otherOptionParent.style.display = "block";
      otherOptionR.setAttribute("required", "required");
    } else {
      otherOptionParent.style.display = "none";
      otherOptionR.removeAttribute("required");
    }
  });
});

form.addEventListener("submit", (x) => {
  x.preventDefault(); // prevent default form submission

  let isValid = true;

  // Trim values to handle edge cases like only spaces
  const nameInput = document.getElementById("name");
  const feedbackInput = document.getElementById("feedback");
  const name = nameInput.value.trim();
  const feedback = feedbackInput.value.trim();

  //not empty, at least 3 characters
  if (!name || name.length < 3) {
    nameInput.classList.add("is-invalid");
    nameInput.classList.remove("is-valid");
    isValid = false;
  } else {
    nameInput.classList.remove("is-invalid");
    nameInput.classList.add("is-valid");
  }

  // Custom validation for feedback: at least 10 characters
  if (!feedback || feedback.length < 10 || hidden.style == "none") {
    feedbackInput.classList.add("is-invalid");
    feedbackInput.classList.remove("is-valid");
    isValid = false;
  } else {
    feedbackInput.classList.remove("is-invalid");
    feedbackInput.classList.add("is-valid");
  }

  // improve radio must be checked
  const improve = document.getElementsByName("improve");
  let selected = false;

  for (let i = 0; i < improve.length; i++) {
    if (improve[i].checked) {
      selected = true;
      break;
    }
  }

  if (!selected) {
    document.getElementById("radioError").style.display = "block";
  } else {
    document.getElementById("radioError").style.display = "none";
  }

  improve.forEach((improve) => {
    improve.addEventListener("change", () => {
      document.getElementById("radioError").style.display = "none";
    });
  });

  const ORadioError = document.getElementById("otherRadioError");
  //improve others radio
  if (OtherRadio.checked) {
    if (!otherOptionR.value.trim() || otherOptionR.value.trim().length < 5) {
      ORadioError.classList.add("is-invalid");
      ORadioError.classList.remove("is-valid");
      ORadioError.style.display = "inline";
      isValid = false;
    } else {
      ORadioError.classList.add("is-valid");
      ORadioError.classList.remove("is-invalid");
      ORadioError.style.display = "none";
    }
  }

  // TOS must be checked

  const TOS = document.getElementById("ToS");
  if (!TOS.checked) {
    TOS.classList.add("is-invalid");
    TOS.classList.remove("is-valid");
    isValid = false;
  } else {
    TOS.classList.add("is-valid");
    TOS.classList.remove("is-invalid");
  }

  // Suggestion must be checked
  if (!suggestions.value) {
    suggestions.classList.add("is-invalid");
    suggestions.classList.remove("is-valid");
    isValid = false;
  } else {
    suggestions.classList.add("is-valid");
    suggestions.classList.remove("is-invalid");
    const others_text = document.getElementById("specify_others");
    // Other Suggestion must not be empty
    if (
      (!others_text.value.trim() || others_text.value.trim().length < 6) &&
      suggestions.value == "Others"
    ) {
      others_text.classList.add("is-invalid");
      others_text.classList.remove("is-valid");
      isValid = false;
    } else {
      others_text.classList.add("is-valid");
      others_text.classList.remove("is-invalid");
    }
  }

  // Final submission or success message
  if (isValid) {
    alert("Thank you for your feedback!");
    form.reset();
    nameInput.classList.remove("is-valid");
    feedbackInput.classList.remove("is-valid");
  }
});
