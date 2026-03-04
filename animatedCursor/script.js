let smallCursor = document.querySelector('.smallCursor');
let shadowCursor = document.querySelector('.shadowCursor');
let body = document.querySelector('body');

let mouseX;
let mouseY;
body.addEventListener('mousemove', function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  smallCursor.style.left = e.clientX + "px";
  smallCursor.style.top = e.clientY + "px";
})

function AnimatedshadowCursor() {
  let currentX = parseFloat(shadowCursor.style.left) || 0
  let currentY = parseFloat(shadowCursor.style.top) || 0

  let distancX = mouseX - currentX;
  let distancY = mouseY - currentY;

  shadowCursor.style.left = currentX + distancX * 0.1 + "px"
  shadowCursor.style.top = currentY + distancY * 0.1 + "px"

  requestAnimationFrame(AnimatedshadowCursor)
}
AnimatedshadowCursor();