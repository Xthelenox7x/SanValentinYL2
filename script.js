document.addEventListener("DOMContentLoaded", function () {
    const heartsContainer = document.querySelector(".hearts-container");
    const botonNo = document.getElementById("botonNo");
    const botonSi = document.getElementById("botonSi");
    const descargar = document.getElementById("descargar");

    descargar.style.display = "none";

    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    setInterval(createHeart, 100);

    botonNo.addEventListener("mouseover", function () {
        const maxX = window.innerWidth - botonNo.offsetWidth - 20; 
        const maxY = window.innerHeight - botonNo.offsetHeight - 20; 

        let x, y;

        do {
            x = Math.random() * maxX;
            y = Math.random() * maxY;
        } while (
            Math.abs(x - botonSi.offsetLeft) < 100 && 
            Math.abs(y - botonSi.offsetTop) < 50
        );

        botonNo.style.position = "absolute";
        botonNo.style.left = `${x}px`;
        botonNo.style.top = `${y}px`;
    });

    botonSi.addEventListener("click", function () {
        descargar.style.display = "block";
        descargar.style.animation = "fadeIn 1s ease-in-out";
    });
});


const pdfInput = document.getElementById("pdfInput");
const pdfName = document.getElementById("pdfName");

if (pdfInput) {
  pdfInput.addEventListener("change", () => {
    if (pdfInput.files.length > 0) {
      pdfName.textContent = `PDF seleccionado: ${pdfInput.files[0].name}`;
    }
  });
}

const btnSi = document.getElementById("btnSi");
const downloadCarta = document.getElementById("downloadCarta");

if(btnSi){
  btnSi.addEventListener("click", ()=>{
    downloadCarta.classList.remove("hidden");
  });
}
