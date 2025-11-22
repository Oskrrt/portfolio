let pil = document.querySelector(".pil");
const knapp = document.querySelector(".knapp");
const sections = document.querySelectorAll(".section");
console.log(sections);
pil.style.opacity = 0;

const options = {
    threshold: 0.7
};
let observer = new IntersectionObserver(makeVisible, options);


function makeVisible(entries) {
    entries.forEach(entry => {
        const className = entry.target.classList[0];
        console.log(className);
        console.log(entry);
       if (className === "s1") {
            pil.style.opacity = 0;
       } else {
            if (entry.isIntersecting) {
                pil.style.opacity = 1;
            }
       }
        
    });
    
}

sections.forEach(section => {
    observer.observe(section)
});