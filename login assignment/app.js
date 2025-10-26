const btn =document.getElementById("btn")

function signup(){
     const name =document.getElementById("name").value.trim()
     const email =document.getElementById("email").value.trim()
     const password =document.getElementById("password").value.trim()
     const number =document.getElementById("number").value.trim()
  if(name!=="" && email!=="" && password!=="" && number !==""){
console.log(`${name} ${email} ${password} ${number}`)   
const user_data ={
    name:name,
    email,email,
    pass:password,
    number:number 
}
localStorage.setItem(`${name}data`,JSON.stringify(user_data))
}
else{
     alert("please enter correct information")
}
     window.location.href="login.html"
}


const login  =document.getElementById("login")

function loginFinally() {
  const checkemail = document.getElementById("checkemail").value.trim();
  const checkpassword = document.getElementById("checkpassword").value.trim();

  let found = false;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);

   
      const user_data = JSON.parse(value);

      if (user_data.email === checkemail && user_data.pass === checkpassword) {
        found = true;
        alert("Login successful!");
        window.location.href = "next.html";
        break;
      
      }

     }
     if (!found) {
       alert("Incorrect email or password!");
   }
}


