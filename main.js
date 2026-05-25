// Смена дня и ночи
document
    .querySelectorAll(".dark-mode-toggle")
    .forEach((el) => {
        el.onclick = () => {
            document.querySelector("html").toggleAttribute("data-dark-mode");
        }
    })

const time = 1250;
const speed = time*0.004;
const bugs_running = function () {
    document
        .querySelectorAll(".background-bugs").forEach((el) => {
        let elStyle = el.style;
        let top = elStyle['top'].replace(/[^0-9,.\-]/g, '')
        if (elStyle['opacity'] === '0') elStyle['opacity'] = '1'
        if (parseInt(top) <= -speed) {
            top = '100';
            elStyle['opacity'] = '0';
        } else top = (parseInt(top) - (speed + Math.random())).toString();
        el.style.top = top + 'vh';
    });
};
bugs_running();
window.setInterval(() => {bugs_running()}, time)