 const box = document.getElementById('box');

 const moveBox = _.debounce(function (event) {
     box.style.left = event.clientX + 'px';
     box.style.top = event.clientY + 'px';
 }, 100); 
 document.addEventListener('mousemove', moveBox);