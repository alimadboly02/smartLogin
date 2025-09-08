const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userPassword = document.getElementById("userPassword");
const signUpBtn = document.getElementById("signUpBtn");
const loginBtn=document.getElementById("loginBtn");
const userLoginEmail=document.getElementById("userLoginEmail");
const userLoginPassword=document.getElementById("userLoginPassword");
const fillData=document.getElementById("fillData");
const SuccessfulData=document.getElementById("SuccessfulData");
const errorData=document.getElementById("errorData");
const existEmail=document.getElementById("existEmail");
const regex ={
    name:/^[a-zA-Z]{3,10}$/,
    userEmail:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    userPassword:/^[a-zA-Z0-9!@#$%^&*()_+{}\[\]:;<>,.?~\\-]{8,}$/
}
let userInfo;
if(localStorage.getItem("userData")!=null){
    userInfo=JSON.parse(localStorage.getItem("userData"));

}else{
    userInfo=[];
}


function signUp() {
    let user={
        name:userName.value,
        email:userEmail.value,
        password:userPassword.value,
     
    }
    console.log(user);
    if(userName.value=="" || userEmail.value=="" || userPassword.value==""){
        fillData.classList.remove("d-none");
        SuccessfulData.classList.add("d-none");
    }
   
       

    if(userName.value.match(regex.name) && userEmail.value.match(regex.userEmail) && userPassword.value.match(regex.userPassword ) && isExist()){

       
                userInfo.push(user);
                console.log(userInfo);
               localStorage.setItem("userData",JSON.stringify(userInfo));
                fillData.classList.add("d-none");
                SuccessfulData.classList.add("d-none");
                signUpBtn.setAttribute('href','index.html');


        }
        
        userName.value="";
        userEmail.value="";
        userPassword.value="";
    

    }
function isExist(){
    for(let i=0;i<userInfo.length;i++){
        if(userEmail.value==userInfo[i].email){
            existEmail.classList.remove("d-none");
            SuccessfulData.classList.add("d-none");
            return false;
        }
    }
    return true;
}


let user = localStorage.getItem("userName");

 function login(){
    let userLoginEmailValue=userLoginEmail.value;
    let userLoginPasswordValue=userLoginPassword.value;
    if(userLoginEmailValue=="" || userLoginPasswordValue==""){
        errorData.classList.add("d-none");
        fillData.classList.remove("d-none");
        SuccessfulData.classList.add("d-none");
       
    }
    else{
    let userData=localStorage.getItem("userData");
    let userObj=JSON.parse(userData);
    console.log(userLoginEmail.value);

    for(let i=0;i<userObj.length;i++){
        if(userLoginEmail.value==userObj[i].email && userLoginPassword.value==userObj[i].password){
            SuccessfulData.classList.remove("d-none");
            fillData.classList.add("d-none");
            errorData.classList.add("d-none");
            userLoginEmail.value="";
            userLoginPassword.value="";
            loginBtn.setAttribute('href','home.html');
            localStorage.setItem("userName",userObj[i].name);
           


        }else{
           console.log("not found");
            errorData.classList.remove("d-none");
            SuccessfulData.classList.add("d-none");
            fillData.classList.add("d-none");


        }
    }
    }
}
function getUserName(){
    let userName=localStorage.getItem("userName");
    document.getElementById("userName").innerHTML=userName;
}

 
 function validateName(){
    let name=userName.value;
    if(name.match(regex.name)){
        userName.classList.remove("is-invalid");
        userName.classList.add("is-valid");
    }
    else{
        userName.classList.remove("is-valid");
        userName.classList.add("is-invalid");
    }
 }
 function validateEmail(){
    let email=userEmail.value;
    if(email.match(regex.userEmail)){
        userEmail.classList.remove("is-invalid");
        userEmail.classList.add("is-valid");
    }
    else{
        userEmail.classList.remove("is-valid");
        userEmail.classList.add("is-invalid");
    }
 }
 function validatePassword(){
    let password=userPassword.value;
    if(password.match(regex.userPassword)){
        userPassword.classList.remove("is-invalid");
        userPassword.classList.add("is-valid");

    }
    else{
        userPassword.classList.remove("is-valid");
        userPassword.classList.add("is-invalid");

    }
 }
 function validateLoginEmail(){
    let loginEmail=userLoginEmail.value;
    if(loginEmail.match(regex.userEmail)){
        userLoginEmail.classList.remove("is-invalid");
        userLoginEmail.classList.add("is-valid");
    }
    else{
        userLoginEmail.classList.remove("is-valid");
        userLoginEmail.classList.add("is-invalid");
    }
 }
function validateLoginPassword(){
    let loginPassword=userLoginPassword.value;
    if(loginPassword.match(regex.userPassword)){
        userLoginPassword.classList.remove("is-invalid");
        userLoginPassword.classList.add("is-valid");
    }
    else{
        userLoginPassword.classList.remove("is-valid");
        userLoginPassword.classList.add("is-invalid");
    }
}
