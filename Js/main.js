// const scrollHeader = () =>{
//     const header = document.getElementById('header')
//     // Add a class if the bottom offset is greater than 50 of the viewport
//     this.scrollY >= 50 ? header.classList.add('scroll-header') 
//                        : header.classList.remove('scroll-header')
// }
// window.addEventListener('scroll', scrollHeader)

// let swiperProducts = new Swiper(".products__container", {
//     spaceBetween: 32,
//     grabCursor: true,
//     centerSlides: true,
//     slidesPerView: 'auto',
//     loop: true,

//     navigation: {
//       nextEl: ".swiper-button-next",
//       prevEl: ".swiper-button-prev",
//     },
//     breakpoints: {
//       640: {
//         slidesPerView: 2,
//         spaceBetween: 20,
//       },
//       768: {
//         slidesPerView: 4,
//         spaceBetween: 40,
//       },
//       1024: {
//         slidesPerView: 5,
//         spaceBetween: 50,
//       },
//     },
// });

// const sr = ScrollReveal({
//   origin: 'top',
//   distance: '60px',
//   duration: 2500,
//   delay: 400,
// })

// sr.reveal('.home__data,.products__container,.footer__container,.footer__info')
// sr.reveal('.home__images',{delay:600, origin:'bottom'})
// sr.reveal('.new__card,.brand__img',{interval:100})
// sr.reveal('.collection__explore:nth-child(1)',{origin:'right'})
// sr.reveal('.collection__explore:nth-child(2)',{origin:'left'})