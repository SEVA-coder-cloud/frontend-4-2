 const slider = document.querySelector('.slider__input');
 const image = document.querySelector('.slider__image');

 const resizeImage = _.debounce((value) => {
     image.style.width = value + 'px';
 }, 100); 

 slider.addEventListener('input', (e) => {
     resizeImage(e.target.value);
 });