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
btnOpenAddCatway?.addEventListener("click", () => {
  currentEditTarget = "catway";
  modalAddCatway?.showModal();
});

btnOpenAddReservation?.addEventListener("click", () => {
  currentEditTarget = "reservation";
  modalAddReservation?.showModal();
});

btnOpenEditCatway?.addEventListener("click", () => {
  currentEditTarget = "catway";
  modalEditCatway?.showModal();
});

btnOpenEditReservation?.addEventListener("click", () => {
  currentEditTarget = "reservation";
  modalEditReservation?.showModal();
});

btnOpenDeleteCatway?.addEventListener("click", () => {
  currentDeleteTarget = "catway";
  modalDelete?.showModal();
});

btnOpenDeleteReservation?.addEventListener("click", () => {
  currentDeleteTarget = "reservation";
  modalDelete?.showModal();
});
