const modalAddCatway = document.getElementById("modalAddCatway");
const modalAddReservation = document.getElementById("modalAddReservation");
const modalEditCatway = document.getElementById("modalEditCatway");
const modalEditReservation = document.getElementById("modalEditReservation");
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
  modalEditCatway.showModal();
});

btnOpenEditReservation.addEventListener("click", () => {
  modalEditReservation.showModal();
});

btnOpenDeleteCatway.addEventListener("click", () => {
  modalDelete.showModal();
});

btnOpenDeleteReservation.addEventListener("click", () => {
  modalDelete.showModal();
});