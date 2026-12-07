const semesterSelect = document.querySelector("#semester-select");
const semesterTitle = document.querySelector("h3"); 
const takeButton = document.querySelector(".course-card-take");

const codeInput = document.querySelector('#course-code');
const nameInput = document.querySelector('#course-name');
const creditsInput = document.querySelector('#course-credits');
const semesterInput = document.querySelector('#course-semester');
const statusInput = document.querySelector('#course-status');

const courseForm = document.querySelector('.course-form');
courseForm.addEventListener('submit', function(event){
    event.preventDefault();
    console.log('form-terkirim');

    const courses = {
        code: codeInput.value,
        name: nameInput.value,
        credits: Number(creditsInput.value),
        semester: Number(semesterInput.value),
        status: statusInput.value,
    }

    const totalSKS = courses.credits + 3;
    console.log(`SKS yang telah diambil: ${totalSKS}`);
    console.log(courses);
})

takeButton.addEventListener('click', function(){
    console.log('Tombol ambil di klik');
});

semesterSelect.addEventListener('change', function(){
    console.log(`Semester ${semesterSelect.value}`);
    semesterTitle.textContent = `Semester ${semesterSelect.value}`;
})

takeButton.addEventListener('click', function () {
  console.log('tombol ambil di klik')
})



// DOM;
// querySelector, '.nama-kelas'; '#nama-id'; 'img';
// textContent ==> tulisan yang tampil
// event: click, change, submit







