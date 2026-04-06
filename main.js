document.getElementById("formvalidation").addEventListener("submit",function(event){
    console.log(event)
    event.preventDefault()
let username=document.getElementById("username").value.trim()
let emailid=document.getElementById("emailid").value
let password=document.getElementById("password").value
let conformpassword=document.getElementById("conformpassword").value
let valid=true;
let usernamepattern=/^[A-Za-z]+ [A-Za-z0-9]+$/
let emailpattern=/^[a-z0-9]+@[a-z]+.com$/
if(username === ""){
    document.getElementById("uerror").innerText="*Name is required"
    valid=false;
}
else if(!usernamepattern.test(username)){
    uerror.innerText="Enter your fullname"
    valid=false;
}
else if(!usernamepattern.test(username)){
    uerror.innerText=""
    valid=true;
}
if(emailid === ""){
    document.getElementById("emailerror").innerText="*Email is required"
    valid=false;
}
else if(!emailpattern.test(emailid)){
    emailerror.innerText="Enter the proper emailid"
    valid=false;
}
else if(emailpattern.test(emailid)){
    emailerror.innerText=""
    valid=true;
}
if(password === ""){
        document.getElementById("passworderror").innerText="*password is required"
        valid=false;
    }
    else if(password.length<3 || password.length>10){
        passworderror.innerText="Enter the password between 3 to 10"
        valid=false
    }
    else if(password.length>3 || password.length<10){
        passworderror.innerText=""
        valid=true;
    }
if(conformpassword === ""){
    document.getElementById("conformerror").innerText="*conform password is required"
    valid=false;
}
else if(password !== conformpassword){
    conformerror.innerText=" Password Not match!"
    valid=false;
}
else if(password === conformpassword){
    conformerror.innerText=""
    valid=true;
}
if(valid){
    alert(`Hi ${username} ,Welcome to our website!` )
}


})
