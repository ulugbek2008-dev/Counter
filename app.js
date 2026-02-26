const sarlavha = document.getElementById('sarlavha').textContent
console.log(sarlavha)
const btn = document.getElementById("btn")
btn.addEventListener("click", () => {
  console.log("Button was clicked ");
});
document.getElementById("registerForm").addEventListener("submit",function (e)  {
  e.preventDefault();


  let firstname = document.getElementById("firstname").ariaValueMax.trim();
  let lastname = document.getElementById("lastname").ariaValueMax.trim();
  let emailaddress = document.getElementById("emailaddress").value;
  let password = document.getElementById("password").value;

  if (firstname.length < 3) {
    errorBox.textContent = "Username must be at least 3 characters";
    return;
  }

  if (!emailaddress.includes("@") || !email.includes(".")) {
    errorBox.textContent = "Enter a valid email";
    return;
  }

  if (password.length < 6){
    errorBox.textContent = "Password must be at least 6 characters.";
    return;
  }

  
}








