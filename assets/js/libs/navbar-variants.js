// Main menu variants beside the Unified UI's hover dropdowns (li.dropdown-hover, navbar.js):
// .navbar-dropdown-click and .navbar-flyout open an item's menu only with the arrow beside it.
// The item's own link always navigates; one menu is open; a click outside or Escape closes it.
document.querySelectorAll('.navbar-dropdown-click, .navbar-flyout').forEach((navbar) => {
    const setOpen = (item, open) => {
        item.classList.toggle('show', open);
        item.querySelector(':scope > .dropdown-menu')?.classList.toggle('show', open);
        item.querySelector(':scope > .nav-dropdown-toggle')?.setAttribute('aria-expanded', String(open));
    };
    const openItem = () => navbar.querySelector('.nav-item.dropdown.show:has(> .nav-dropdown-toggle)');
    navbar.addEventListener('click', (event) => {
        const toggle = event.target.closest('.nav-dropdown-toggle');
        if (!toggle) {
            return;
        }
        const item = toggle.closest('.nav-item');
        const open = openItem();
        if (open && open !== item) {
            setOpen(open, false);
        }
        setOpen(item, !item.classList.contains('show'));
    });
    document.addEventListener('click', (event) => {
        const open = openItem();
        if (open && !navbar.contains(event.target)) {
            setOpen(open, false);
        }
    });
    document.addEventListener('keydown', (event) => {
        const open = openItem();
        if (event.key === 'Escape' && open) {
            setOpen(open, false);
            open.querySelector(':scope > .nav-dropdown-toggle').focus();
        }
    });
});
