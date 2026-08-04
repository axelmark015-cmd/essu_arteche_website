const form = document.getElementById("profile-form");
const fullNameInputField = document.getElementById("full-name");
const genderCheckBox = document.getElementById("gender");
const interestCheckBox = document.getElementById("interests");
const courseSelectionBox = document.getElementById("course");
const emailInputField = document.getElementById("email");
const messageInput = document.getElementById("message");

const alertPlaceholder = document.getElementById("alertPlaceHolder");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  handleSubmission();
});

function validateForm() {
  if (fullNameInputField.value.trim() === "") {
    alert("Please input your full name.");

    fullNameInputField.classList.add("input-error");
    fullNameInputField.focus();

    return false;
  }
  if (fullNameInputField.value.trim().length < 3) {
    alert("Full name must not be less than 3 characters", "danger");

    fullNameInputField.classList.add("input-error");
    fullNameInputField.focus();

    return false;
  }
  const gender = genderCheckBox.querySelector('input[name="gender"]:checked');
  if (!gender) {
    alert("Gender must not be empty", "danger");
    gender.classList.add("input-error");
    gender.focus();
    return false;
  }

  if (emailInputField.value == "") {
    alert("Email must not be empty");
    emailInputField.classList.add("input-error");
    emailInputField.focus();
    return false;
  }
  const interest = interestCheckBox.querySelectorAll(
    'input[type="checkbox"]:checked',
  );
  if (interest.length === 0) {
    alert("You must select at least 1 Interest");
    interestCheckBox.classList.add("input-error");
    interestCheckBox.focus();
    return false;
  }
  if (messageInput.value == "") {
    alert("Message Field must not be empty");
    messageInput.classList.add("input-error");
    messageInput.focus();
    return false;
  }

  return true;
}
function handleSubmission() {
  if (validateForm()) {
    alert(
      `Submission successful!\nFull Name: ${fullNameInputField.value}\nEmail: ${emailInputField.value}\nCourse: ${courseSelectionBox.value}\nGender: ${genderCheckBox.querySelector('input[name="gender"]:checked').value}\nInterests: ${Array.from(
        interestCheckBox.querySelectorAll('input[type="checkbox"]:checked'),
      )
        .map((checkbox) => checkbox.parentElement.textContent.trim())
        .join(", ")}\nMessage: ${messageInput.value}`,
    );
    resetForm();
  }
}

function resetForm() {
  fullNameInputField.value = "";
  emailInputField.value = "";
  courseSelectionBox.value = "";
  genderCheckBox.querySelector('input[name="gender"]:checked').checked = false;

  interestCheckBox
    .querySelectorAll('input[name="interest"]:checked')
    .forEach((checkbox) => {
      checkbox.checked = false;
    });
  messageInput.value = "";
  alertPlaceholder.innerText = "";
}

fullNameInputField.addEventListener("input", function () {
  if (this.value.trim() !== "") {
    this.classList.remove("input-error");
  }
});
emailInputField.addEventListener("input", function () {
  if (this.value.trim() !== "") {
    this.classList.remove("input-error");
  }
});
messageInput.addEventListener("input", function () {
  if (this.value.trim() !== "") {
    this.classList.remove("input-error");
  }
});
genderCheckBox.addEventListener("change", function () {
  if (this.querySelector('input[name="gender"]:checked')) {
    this.classList.remove("input-error");
  }
});
interestCheckBox.addEventListener("change", function () {
  if (this.querySelectorAll('input[type="checkbox"]:checked').length > 0) {
    this.classList.remove("input-error");
  }
});
