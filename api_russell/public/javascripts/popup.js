const modalAddCatway = document.getElementById("modalAddCatway");
const modalAddReservation = document.getElementById("modalAddReservation");
const modalEdit = document.getElementById("modalEdit");
const modalDelete = document.getElementById("modalDelete");


const btnOpenAddCatway = document.getElementById("btnOpenAddCatway");
const btnOpenEditCatway = document.getElementById("btnOpenEditCatway");
const btnOpenDeleteCatway = document.getElementById("btnOpenDeleteCatway");

const btnOpenAddReservation = document.getElementById("btnOpenAddReservation");
const btnOpenEditReservation = document.getElementById("btnOpenEditReservation");
const btnOpenDeleteReservation = document.getElementById("btnOpenDeleteReservation");


// OUVERTURE DES POPUPS
btnOpenAddCatway.addEventListener("click", () => {
  modalAddCatway.showModal();
});

btnOpenAddReservation.addEventListener("click", () => {
  modalAddReservation.showModal();
});

btnOpenEditCatway.addEventListener("click", () => {
  modalEdit.showModal();
});

btnOpenEditReservation.addEventListener("click", () => {
  modalEdit.showModal();
});

btnOpenDeleteCatway.addEventListener("click", () => {
  modalDelete.showModal();
});

btnOpenDeleteReservation.addEventListener("click", () => {
  modalDelete.showModal();
});