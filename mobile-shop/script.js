// // active navbar 
// let nav =document.querySelector(".navigation-wrap");

// if(window.document.documentElement.scrollTop >20){
//     nav.classList.add(".scroll-on");
// } else{
//     nav.classList.remove(".scroll-on");
// }
// //hide navabr
// let navBar=document.querySelectorAll(".nav-link");
// let navCollapse=document.querySelector(".navbar-collapse.collapse");
// navBar.forEach(function(e){
//     e.addEventListener("click", function(){
//         navCollapse.classList.remove(".show");
//     })
// })

//active navbar
let nav = document.querySelector(".navigation-wrap");
window.onscroll=function(){
    if(document.documentElement.scrollTop > 10){
        nav.classList.add("scroll-on");
    }else{
        nav.classList.remove("scroll-on");
    }
}

//nab hide
let navBar = document.querySelectorAll(".nav-link");
let navCollapse = document.querySelector(".navbar-collapse.collapse");
navBar.forEach(function(e){
    e.addEventListener("click", function(){
        navCollapse.classList.remove("show");
    })
})

//toggel
let modeBtn =document.querySelector("#mode");
        let current="light";
        let body=document.querySelector("body");

        modeBtn.addEventListener("click", ()=>{
            if (current=="light") {
                body.classList.toggle("dark");
                // body.classList.toggle("light");
                current="dark";
            } else {
                body.classList.add("light");
                body.classList.remove("dark");
                current="light";
            }
            console.log(current);
        })