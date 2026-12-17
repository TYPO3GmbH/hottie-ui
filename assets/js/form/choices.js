(function() {
    const elementsWithChoicesJs = document.querySelectorAll('[data-choicesjs]');
    if (elementsWithChoicesJs.length >= 1) {
        import('choices.js').then(({ default: Choices }) => {
            elementsWithChoicesJs.forEach(function (element) {
                const options = element.dataset.choicesjs ? JSON.parse(element.dataset.choicesjs) : {};
                if (element.type === 'select-one') {
                    // A single select holds one item already, its placeholder. Choices.js 11 counts it towards
                    // maxItemCount, so `maxItemCount: 1` would offer no option at all.
                    delete options.maxItemCount;
                }
                const choices = new Choices(element, options);
                element.addEventListener('set-choices-value', function(e) {
                    const value = e.detail.value;
                    choices.setChoiceByValue(value);
                });
                // Choices.js reads the state of the select only once, while a script may change it any time
                new MutationObserver(() => {
                    choices[element.disabled ? 'disable' : 'enable']();
                }).observe(element, { attributes: true, attributeFilter: ['disabled'] });
            });
        });
    }
})();
