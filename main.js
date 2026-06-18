const cell = document.querySelectorAll('.block .cell');
const card = document.querySelectorAll('.block .cell .card');

let cur;
let sec;

for (let i = 0; i < card.length; i++) {
    card[i].ondragstart = function () {
        card[i].style.opacity = 0;
        cur = card[i];
    };
    card[i].ondragend = function () {
        card[i].style.opacity = null;
    };
};

for (let i = 0; i < cell.length; i++) {
    cell[i].ondragover = () => {
        cell[i].style = 'background: lime; border-color: white;'
        sec = cell[i].firstElementChild;
        return false;
    };
    cell[i].ondragleave = () => {
        cell[i].style = null;
    };
    cell[i].ondrop = () => {
        cur.parentElement.append(sec);
        cell[i].append(cur);
    };
};