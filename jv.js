document.onclick = function(event) {
    const target = event.target;

    if (target.className === 'plus') {
        let parent = target.parentElement;
        let score = parent.querySelector('span');
        let current = Number(score.innerText);
        score.innerText = current + 1;
    }

    if (target.className === 'minus') {
        let parent = target.parentElement;
        let score = parent.querySelector('span');
        let current = Number(score.innerText);
        if (current > 0) {
            score.innerText = current - 1;
        }
    }

    if (target.classList.contains('del')) {
        target.closest('.card').remove();
    }
};