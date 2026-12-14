// When an accordion item opens while its heading sits above the viewport (the item above it just
// closed), scroll back to the heading, as live on Hottie.
document.addEventListener('shown.bs.collapse', (event) => {
    if (!event.target.closest('.accordion')) return;
    const heading = event.target.previousElementSibling;
    if (!heading) return;
    const top = heading.getBoundingClientRect().top + window.scrollY - 5;
    if (top < window.scrollY) {
        window.scrollTo({ top, behavior: 'smooth' });
    }
});
