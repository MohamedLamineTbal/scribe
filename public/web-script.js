const submitModal = new bootstrap.Modal(document.getElementById("submit-modal"));

document.getElementById("scribe-form").addEventListener("submit", function() {
    submitModal.show();
})