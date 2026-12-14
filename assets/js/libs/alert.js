// A page alert of the bundle's layout closes itself after 5 seconds, unless it reports an error.
document.querySelectorAll('.alert-pagegroup-container [role="alert"]').forEach((element) => {
    if (element.dataset.severity === 'danger') {
        return;
    }
    setTimeout(() => element.querySelector('[data-bs-dismiss="alert"]')?.click(), 5000);
});
