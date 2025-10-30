document.getElementById("myForm").addEventListener("submit", function(event) {
event.preventDefault();
let name = document.getElementById("name").value;
let email = document.getElementById("email").value;


  if (name === "" || email === "") {
    alert("Lütfen tüm alanları doldurun!");
  } else {
    alert("Form başarıyla gönderildi!");
  }

});