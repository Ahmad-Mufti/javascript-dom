// FORM
const codeInput = document.querySelector("#course-code");
const nameInput = document.querySelector("#course-name");
const creditsInput = document.querySelector("#course-credits");
const semesterInput = document.querySelector("#course-semester");
const statusInput = document.querySelector("#course-status");

const courseForm = document.querySelector(".course-form");

courseForm.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("form-terkirim");

  const course = {
    code: codeInput.value,
    name: nameInput.value,
    credits: Number(creditsInput.value),
    semester: Number(semesterInput.value),
    status: statusInput.value,
  };
});


// DETAIL
const semesterTitle = document.querySelector("h3");
const semesterSelect = document.querySelector("#semester-select");

semesterSelect.addEventListener("change", function () {
  console.log(`Semester ${semesterSelect.value}`);
  semesterTitle.textContent = `Semester ${semesterSelect.value}`;
});


// KARTU

const takeButton = document.querySelector(".course-card-take");




takeButton.addEventListener("click", function () {
  console.log("Tombol ambil di klik");
});
