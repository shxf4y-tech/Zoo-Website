
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    if (navLinks) {
        navLinks.classList.toggle("active");
    }
}

document.querySelectorAll('.links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.getElementById("navLinks");
        if (navLinks) navLinks.classList.remove("active");
    });
});

const slider = document.querySelector('.slider');
if (slider) {
    let nextBtn = document.querySelector('.next');
    let prevBtn = document.querySelector('.prev');
    let sliderList = slider.querySelector('.list');
    let thumbnail = document.querySelector('.thumbnail');

    let autoNext = setInterval(() => {
        if (nextBtn) nextBtn.click();
    }, 5000);

    function moveslider(direction) {
        let sliderItem = slider.querySelectorAll('.item');
        let thumbnailItem = thumbnail.querySelectorAll('.item');

        if (direction === 'next') {
            sliderList.appendChild(sliderItem[0]);
            thumbnail.appendChild(thumbnailItem[0]);
            slider.classList.add('next');
        } else {
            sliderList.prepend(sliderItem[sliderItem.length - 1]);
            thumbnail.prepend(thumbnailItem[thumbnailItem.length - 1]);
            slider.classList.add('prev');
        }

        slider.addEventListener('animationend', function() {
            slider.classList.remove('next');
            slider.classList.remove('prev');
        }, { once: true });

        clearInterval(autoNext);
        autoNext = setInterval(() => {
            if (nextBtn) nextBtn.click();
        }, 5000);
    }

    if (nextBtn) nextBtn.onclick = () => moveslider('next');
    if (prevBtn) prevBtn.onclick = () => moveslider('prev');
}

const buttons = document.querySelectorAll(".cat-btns");
const animals = document.querySelectorAll(".types");
if (buttons.length > 0) {
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;
            animals.forEach(animal => {
                if (filter === "all" || animal.dataset.category === filter) {
                    animal.style.display = "flex";
                    animal.style.flexDirection = "column";
                } else {
                    animal.style.display = "none";
                }
            });
        });
    });
}

let buyBtns = document.getElementsByClassName('buybtn');
let msg = document.getElementById('message');
if (buyBtns.length > 0 && msg) {
    for (let btn of buyBtns) {
        btn.onclick = () => {
            msg.classList.add('show');
            setTimeout(() => {
                msg.classList.remove('show');
            }, 3000);
        };
    }
}


const bookBtn = document.querySelector('.book-btn');
if (bookBtn) {
    bookBtn.addEventListener('click', () => {
        window.location.href = "tickets.html";
    });
}

const expBtn = document.querySelector('.exp-btn');
if (expBtn) {
    expBtn.addEventListener('click', () => {
        window.location.href = "animals.html";
    });
}

let neonBtn = document.querySelector('.neon-btn');
if (neonBtn) {
    neonBtn.addEventListener('click', function(e) {
        e.preventDefault(); 
        alert('Thank You For Contacting!');
    });
}











