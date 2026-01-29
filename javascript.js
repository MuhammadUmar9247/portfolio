// TYPING EFFECT
const roles=["Frontend Engineer","Passionate Web Developer","UI/UX Focused Coder"];
let i=0,j=0,isDeleting=false;
function type(){
  let text=roles[i];
  document.getElementById("typing").innerHTML=text.slice(0,j);
  if(!isDeleting && j++===text.length){isDeleting=true;}
  else if(isDeleting && j--===0){isDeleting=false;i=(i+1)%roles.length;}
  setTimeout(type,100);
}
type();

// DARK/LIGHT MODE
const toggle=document.getElementById("darkModeToggle");
toggle.addEventListener("click",()=>{document.body.classList.toggle("dark-mode");});

// SCROLL HIGHLIGHT
const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav nav a");
window.addEventListener("scroll",()=>{
  let current="";
  sections.forEach(section=>{if(pageYOffset>=section.offsetTop-60){current=section.getAttribute("id");}});
  navLinks.forEach(link=>{link.classList.remove("active");if(link.getAttribute("href").includes(current)){link.classList.add("active");}});
});

// PROJECT MODAL
