// FORM
const courseForm = document.querySelector(".course-form");

const codeInput = document.querySelector("#course-code");
const nameInput = document.querySelector("#course-name");
const creditsInput = document.querySelector("#course-credits");
const semesterInput = document.querySelector("#course-semester");
const statusInput = document.querySelector("#course-status");

courseForm.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("form-terkirim");

  const courses = {
    code: codeInput.value,
    name: nameInput.value,
    credits: Number(creditsInput.value),
    semester: Number(semesterInput.value),
    status: statusInput.value,
  };

  const totalSKS = courses.credits + 3;
  console.log(`SKS yang telah diambil: ${totalSKS}`);
  console.log(courses);
});

// DETAIL
const semesterSelect = document.querySelector("#semester-select");
const semesterTitle = document.querySelector("h3");

semesterSelect.addEventListener("change", function () {
  console.log(`Semester ${semesterSelect.value}`);
  semesterTitle.textContent = `Semester ${semesterSelect.value}`;
});

// CARD
const cardElement = document.querySelector('.course-card');

const passedChips = document.querySelector('.course-card-state');
const passedCheckbox = document.querySelector('.course-card-check');
const takeButton = document.querySelector(".course-card-take");
const deleteButton = document.querySelector('.course-card-delete')


takeButton.addEventListener("click", function () {
  cardElement.classList.toggle('is-taken');

  if (cardElement.classList.contains('is-taken')) {
    takeButton.textContent = 'Lepas';
  } else {
    takeButton.textContent = 'Ambil';
  }
});

passedCheckbox.addEventListener('change', function () {
  if (passedCheckbox.checked) {
    cardElement.classList.add('is-passed');
    passedChips.textContent = 'Lulus';
  } else {
    cardElement.classList.remove('is-passed');
    passedChips.textContent = 'Diambil';
  }
})

deleteButton.addEventListener('click', function () {
  console.log('Tombol Hapus diKlik');
})