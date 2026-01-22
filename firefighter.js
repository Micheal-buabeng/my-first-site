
const testimonials = [
    {
        name: "...Mallic basentali",
        photoUrl: "com-1.jpg",
        text: " One team, one mission."
    },
    {
        name: "...Mallic basentali",
        photoUrl: "com12.jpeg",
        text: " In fire, we trust each other."
    },
    {
        name: "...Mallic basentali",
        photoUrl: "images (1).jpeg",
        text: "Together, we save lives."
    },

];
const imgEl = document.querySelector('.image-1')
const textEl = document.querySelector('.box-para')
const userNameEl = document.querySelector('.username')
let i = 0;
updateTestimonial();
function updateTestimonial() {
    const { name, photoUrl, text } = testimonials[i]
    imgEl.src = photoUrl;
    textEl.innerText = text;
    userNameEl.innerText = name;

    i++;
    if (i === testimonials.length) {
        i = 0;
    }
    setTimeout(() => {
        updateTestimonial();
    }, 10000)

}


const motivationalWords = [

    {
        title: "...beatrice",
        picture: "images (3).jpeg",
        statement: "Every life matter"
    },
    {
        title: "...Nana Esi",
        picture: "fire officer2.jpeg",
        statement: "Fearless in the face of danger"
    },
    {
        title: "...Gabriella",
        picture: "com13.jpeg",
        statement: "Courage under fire"
    }

]

let idex = 0;
const picEl = document.querySelector('.image-2')
const titleEl = document.querySelector('.title')
const statementEl = document.querySelector('.box-1-para')

updateTestimonial1()

function updateTestimonial1() {
    const { title, picture, statement } = motivationalWords[idex]
    picEl.src = picture;
    statementEl.innerText = statement;
    titleEl.innerText = title;

    idex++;
    if (idex === motivationalWords.length) {
        idex = 0;
    }
    setTimeout(() => {
        updateTestimonial1();
    }, 10000)

}
const lastUpdate = [
    {
        identity: "...Micbreeze",
        image: "firecar.jpeg",
        text3: "Duty,honor,and service"
    },
    {
        identity: "...Priscilla",
        image: "image(1).jpeg",
        text3: "Turning chaos into hope"
    },
    {
        identity: "...Mary",
        image: "images (5).jpeg",
        text3: "We run towards what other run from"
    },


]

let icon = 0;
const imageEl = document.querySelector('.image3');
const identityEl = document.querySelector('.identity');
const text3El = document.querySelector('.box-2-para');

updateTestimonial2();

function updateTestimonial2() {
    const { identity, image, text3 } = lastUpdate[icon];
    imageEl.src = image;
    identityEl.innerText = identity;
    text3El.innerText = text3;
    icon++;

    setTimeout(() => {
        updateTestimonial2();
    }, 10000)
}




function alertIterm() {
    const buttonEl = document.querySelector('.bon')

    if (buttonEl.innerHTML === "REPORT FIRE") {
        console.log("happy")

    }


    alert(`Great`)

}

function showDialog() {
    document.querySelector('dialog').showModal()


}

