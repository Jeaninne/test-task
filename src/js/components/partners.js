const ROW_1 = [
    { name: "American Express", icon: '<img src="/img/icons/payment/amex.svg" alt="American Express" class="Media" width="44" height="44">' },
    { name: "Paysafecard",      icon: '<img src="/img/icons/payment/paysafecard.svg" alt="Paysafecard" class="Media" width="44" height="44">' },
    { name: "Visa",             icon: '<img src="/img/icons/payment/visa.svg" alt="Visa" class="Media" width="44" height="44">' },
    { name: "SEPA",             icon: '<img src="/img/icons/payment/sepa.svg" alt="SEPA" class="Media" width="44" height="44">' },
    { name: "Klarna",           icon: '<img src="/img/icons/payment/klarna.svg" alt="Klarna" class="Media" width="44" height="44">' },
    { name: "Przelewy24",       icon: '<img src="/img/icons/payment/przelewy24.svg" alt="Przelewy24" class="Media" width="44" height="44">' }
];

const ROW_2 = [
    { name: "iDeal",       icon: '<img src="/img/icons/payment/ideal.svg" alt="iDeal" class="Media" width="44" height="44">' },
    { name: "Alipay",      icon: '<img src="/img/icons/payment/alipay.svg" alt="Alipay" class="Media" width="44" height="44">' },
    { name: "UnionPay",    icon: '<img src="/img/icons/payment/unionpay.svg" alt="UnionPay" class="Media" width="44" height="44">' },
    { name: "Mastercard",  icon: '<img src="/img/icons/payment/mastercard.svg" alt="Mastercard" class="Media" width="44" height="44">' },
    { name: "Giropay",     icon: '<img src="/img/icons/payment/giropay.svg" alt="Giropay" class="Media" width="44" height="44">' },
    { name: "Bancontact",  icon: '<img src="/img/icons/payment/bancontact.svg" alt="Bancontact" class="Media" width="44" height="44">' }
];

function buildTile(item) {
    const tile = document.createElement("div");
    tile.className = "tile";

    const icon = document.createElement("div");
    icon.className = "tile-icon";
    icon.setAttribute("data-method", item.name);
    icon.innerHTML = item.icon;

    const label = document.createElement("span");
    label.className = "tile-label";
    label.textContent = item.name;

    tile.appendChild(icon);
    tile.appendChild(label);
    return tile;
}

const BASE_SPEED = 25;
const ROW2_SPEED = BASE_SPEED * (38 / 34);

function setRowSpeed(rowEl, speedPxPerSec) {
    const unitWidth = rowEl.scrollWidth / 2;
    const duration = unitWidth / speedPxPerSec;
    rowEl.style.setProperty("--marquee-duration", duration + "s");
}

function buildFragment(items) {
    const frag = document.createDocumentFragment();
    items.forEach(function (item) {
        frag.appendChild(buildTile(item));
    });
    return frag;
}

function fillRow(rowEl, items) {
    rowEl.innerHTML = "";
    rowEl.appendChild(buildFragment(items));

    
    
    const singleSetWidth = rowEl.scrollWidth;
    const copiesNeeded = singleSetWidth > 0
        ? Math.max(1, Math.ceil(window.innerWidth / singleSetWidth))
        : 1;

    for (let i = 1; i < copiesNeeded; i++) {
        rowEl.appendChild(buildFragment(items));
    }

    
    
    const unitNodes = Array.from(rowEl.children);
    const dupFrag = document.createDocumentFragment();
    unitNodes.forEach(function (node) {
        dupFrag.appendChild(node.cloneNode(true));
    });
    rowEl.appendChild(dupFrag);
}

export function initPartners() {
    const row1 = document.getElementById("row1");
    const row2 = document.getElementById("row2");
    if (!row1 || !row2) return;

    function render() {
        fillRow(row1, ROW_1);
        fillRow(row2, ROW_2);
        setRowSpeed(row1, BASE_SPEED);
        setRowSpeed(row2, ROW2_SPEED);
    }

    render();

    let resizeTimer;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(render, 200);
    });
}
