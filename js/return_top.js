window.addEventListener("scroll", function() {
  var pxy =document.documentElement.scrollTop;
  var Element = document.getElementById("myBtn");
  if (pxy >= 20) {
      Element.style.display = "block";
  } else {
      Element.style.display = "none";
  }
});
var Element = document.getElementById("myBtn");
Element.onclick=function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}