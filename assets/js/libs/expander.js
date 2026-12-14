// An .expander starts open when its content is shorter than the collapsed height.
document.querySelectorAll('.expander').forEach((element) => {
    const checkbox = element.getElementsByClassName('expander-checkbox')[0];
    const content = element.getElementsByClassName('expander-content')[0];
    const inner = element.getElementsByClassName('expander-content-inner')[0];
    if (checkbox && content && inner && inner.clientHeight < content.clientHeight) {
        checkbox.checked = true;
    }
});
