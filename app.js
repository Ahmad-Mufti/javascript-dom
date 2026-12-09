// DATABASE isinya course dari form, untuk dibikin elemen kartunya, lalu ditampilkan
const database = [
  { code: 'kode-1', name: 'mata-kuliah1', semester: 1, credits: 2, status: 'Wajib', isTaken: true, isPassed: true },
  { code: 'kode-1', name: 'mata-kuliah1', semester: 1, credits: 2, status: 'Wajib', isTaken: true, isPassed: true },
  { code: 'kode-2', name: 'mata-kuliah2', semester: 2, credits: 2, status: 'Wajib', isTaken: false, isPassed: false },
  { code: 'kode-2', name: 'mata-kuliah2', semester: 2, credits: 2, status: 'Wajib', isTaken: false, isPassed: false },
  { code: 'kode-3', name: 'mata-kuliah3', semester: 3, credits: 2, status: 'Wajib', isTaken: false, isPassed: false },
  { code: 'kode-3', name: 'mata-kuliah3', semester: 3, credits: 2, status: 'Wajib', isTaken: false, isPassed: false },
];

// FORM
const courseForm = document.querySelector(".course-form");

const codeInput = document.querySelector("#course-code");
const nameInput = document.querySelector("#course-name");
const creditsInput = document.querySelector("#course-credits");
const semesterInput = document.querySelector("#course-semester");
const statusInput = document.querySelector("#course-status");

courseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const courses = {
    code: codeInput.value,
    name: nameInput.value,
    credits: Number(creditsInput.value),
    semester: Number(semesterInput.value),
    status: statusInput.value,
    isTaken: false,
    isPassed: false,
  };

  database.push(courses);

  // OPSI 1
  // showCard(database);
  // semesterSelect.value = '';
  // semesterTitle.textContent = 'Semua mata kuliah';

  // OPSI 2
  const filteredCourses = database.filter(courses => courses.semester === Number(semesterInput.value));
  showCard(filteredCourses);
  semesterSelect.value = semesterInput.value;
  semesterTitle.textContent = `Semester ${semesterInput.value}`;

  courseForm.reset()
});

// DETAIL
const semesterSelect = document.querySelector("#semester-select");
const semesterTitle = document.querySelector("h3");


const optionAll = document.createElement('option')
optionAll.value = '';
optionAll.textContent = 'Lihat semua';
semesterSelect.append(optionAll)



semesterSelect.addEventListener("change", function () {
  if (semesterSelect.value === '') {
    semesterTitle.textContent = `Semua mata kuliah`;
    showCard(database);
  } else {
    semesterTitle.textContent = `Semester ${semesterSelect.value}`;
    const filteredCourses = database.filter((courses) => courses.semester === Number(semesterSelect.value))
    showCard(filteredCourses);
  }
});

// CARD
const cardParent = document.querySelector('ul');



// FUNCTION HELPER

function createCard(courses) {
  const courseCard = document.createElement('li')
  courseCard.classList.add('course-card')
  if (courses.isTaken) {
    courseCard.classList.add('is-taken')
  }
  if (courses.isPassed && courseCard.classList.contains('is-taken')) {
    courseCard.classList.add('is-passed')
  }
  

  const cardTop = document.createElement('div')
  cardTop.classList.add('course-card-top')
  courseCard.append(cardTop)

  const courseCode = document.createElement('span')
  courseCode.classList.add('course-card-code')
  courseCode.textContent = courses.code
  cardTop.append(courseCode);
  const courseCredits = document.createElement('span')
  courseCredits.classList.add('course-card-credits')
  courseCredits.textContent = `${courses.credits} SKS` // kita bikin jadi string ${courses.credits}
  cardTop.append(courseCredits);

  const courseName = document.createElement('h4');
  courseName.classList.add('course-card-name');
  courseName.textContent = courses.name;
  courseCard.append(courseName)

  const cardMeta = document.createElement('div');
  cardMeta.classList.add('course-card-meta');
  courseCard.append(cardMeta);

  const courseStatus = document.createElement('span')
  courseStatus.classList.add('course-card-status');
  courseStatus.textContent = courses.status;
  cardMeta.append(courseStatus);
  // PERLU LISTENER CHECKBOX
  const courseState = document.createElement('span')
  courseState.classList.add('course-card-state')
  courseState.textContent = 'Diambil'
  if (courses.isPassed) {
    courseState.textContent = 'Lulus'
  }
  cardMeta.append(courseState);

  // PERLU LISTENER TAKE BUTTON
  const coursePassed = document.createElement('label')
  coursePassed.classList.add('course-card-passed')
  courseCard.append(coursePassed);

  // PERLU LISTENER TAKE BUTTON
  const courseCheckbox = document.createElement('input')
  courseCheckbox.classList.add('course-card-check')
  courseCheckbox.type = 'checkbox';
  if (courses.isPassed) {
    courseCheckbox.checked = true;
  }
  coursePassed.append(courseCheckbox);
  coursePassed.append('Lulus')

  const cardActions = document.createElement('div')
  cardActions.classList.add('course-card-actions')
  courseCard.append(cardActions)

  // PERLU LISTENER TAKE BUTTON
  const takeButton = document.createElement('button')
  takeButton.classList.add('course-card-take');
  takeButton.textContent = 'Ambil'
  if (courses.isTaken) {
    takeButton.textContent = 'Lepas';
  }
  
  cardActions.append(takeButton);
  const deleteButton = document.createElement('button')
  deleteButton.classList.add('course-card-delete')
  deleteButton.textContent = 'Hapus'
  cardActions.append(deleteButton)


  takeButton.addEventListener("click", function () {
    courseCard.classList.toggle('is-taken');
  
    if (courseCard.classList.contains('is-taken')) {
      takeButton.textContent = 'Lepas';
      courses.isTaken = true;
    } else {
      takeButton.textContent = 'Ambil';
      courses.isTaken = false;
    }
  });
  
  courseCheckbox.addEventListener('change', function () {
    if (courseCheckbox.checked) {
      courseCard.classList.add('is-passed');
      courseState.textContent = 'Lulus';
      courses.isPassed = true
    } else {
      courseCard.classList.remove('is-passed');
      courseState.textContent = 'Diambil';
      courses.isPassed = false
    }
  })
  
  deleteButton.addEventListener('click', function () {
    const indexToDelete = database.indexOf(courses);
    database.splice(indexToDelete, 1);

    if (semesterSelect.value === '') {
      showCard(database);
    } else {
      const filteredCourses = database.filter(courses => courses.semester === Number(semesterSelect.value))
      showCard(filteredCourses);
    }
  })

  return courseCard;
}

function showCard(database) {
  cardParent.replaceChildren();

  for (let i = 0; i < database.length; i++) {
    const cardElement = createCard(database[i]);
    cardParent.append(cardElement);
  }
}



// INITIALIZATION (TAMPILAN FRESH)

semesterSelect.value = ''
semesterTitle.textContent = 'Semua mata kuliah'
showCard(database);