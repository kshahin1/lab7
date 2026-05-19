const giris = document.getElementById('metn');
const buton = document.getElementById('duyme');
const netice = document.getElementById('netice');
buton.onclick = function() {
    netice.textContent = giris.value;
};