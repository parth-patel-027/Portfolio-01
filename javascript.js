console.log("hello");
function downloadResume() {
  const link = document.createElement('a');
  link.href = 'Parth_Patel_Resume (1).pdf_20261204_073920_0000.pdf'; 
  link.download = ''; 
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
var sidemenu= document.getElementById("sidemenu");

function openmenu(){
  sidemenu.style.right="0";
}
function closenmenu(){
  sidemenu.style.right="-200px";
}
function openpage() {
  window.location.href = "WhatsApp Image 2026-12-01 at 7.00.32 PM.jpeg";
}
 function openPythonCertificate() {
  window.open('Internship_Parth Patel_20261228111915 PYTHON SQL.pdf', '_blank');
}
