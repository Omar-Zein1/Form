let form=document.querySelector("form")
let fname=document.querySelector("#first-name");
let lname=document.querySelector("#last-name");
let phone=document.querySelector("#phone");
let BD=document.querySelector("#BD");
let mail=document.querySelector("#mail");
let password=document.querySelector("#password");
let co=document.querySelector("#ps");
let fnameUL=document.querySelector(".fname");
let lnameUL=document.querySelector(".lname");
let phUL=document.querySelector(".ph");
let bdUL=document.querySelector(".bd");
let mailUL=document.querySelector(".mail");
let psUL=document.querySelector(".pss");
let nameRegex=/^[A-Z][a-z]{2,19}$/;
let phoneRegex=/^01[1250][0-9]{8}$/;
let BDRegex=/^\d{2}\/\d{2}\/\d{4}$/;
let mailRegex=/^[a-z][\w!@#$%^&*()_]{5,50}@[a-z]{2,10}.com$/;
let passwordRegex=/^[\w!@#$%^&*()_]{8,50}$/;
let f;
let l;
let p;
let b;
let m;
let ps;
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(f&&l&&p&&b&&m&&ps){
        form.submit();
        window.location.href = "success.html";
    }
    else{
        Swal.fire({
      icon: "error",
      title: "Error",
      text: "Check the inputs",
      confirmButtonText: "Ok!"
    });
    }
})
fname.addEventListener("input",()=>{
    let value=fname.value;
    f=nameRegex.test(value);
    if(nameRegex.test(value)){
        fnameUL.innerHTML=`<li><i class="fa-solid fa-circle-check"> </i>Valid Name!</li>`
        fnameUL.style.color="#28a745"
    }else{
        fnameUL.innerHTML=`
                           <li><i class="fa-solid fa-circle-xmark"></i> First name must start with capital letter</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> only letters</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> have no space</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> more than 3 letters</li>                         
        `
        fnameUL.style.color="red"
    }
})
lname.addEventListener("input",()=>{
    let value=lname.value;
    l=nameRegex.test(value);
    if(nameRegex.test(value)){
        lnameUL.innerHTML=`<li><i class="fa-solid fa-circle-check"> </i>Valid Name!</li>`
        lnameUL.style.color="#28a745"
    }else{
        lnameUL.innerHTML=`
                           <li><i class="fa-solid fa-circle-xmark"></i> Last name must start with capital letter</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> only letters</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> have no space</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> more than 3 letters</li>                         
        `
        lnameUL.style.color="red"
    }
})
phone.addEventListener("input",()=>{
    let value=phone.value;
    p=phoneRegex.test(value);
    if(phoneRegex.test(value)){
        phUL.innerHTML=`<li><i class="fa-solid fa-circle-check"> </i>Valid Number!</li>`
        phUL.style.color="#28a745"
    }else{
        phUL.innerHTML=`
                           <li><i class="fa-solid fa-circle-xmark"></i> phone number must start with 010 or 011 or 015 or 012</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> only 11 digit</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> have no space</li>
        `
        phUL.style.color="red"
    }
})
BD.addEventListener("input",()=>{
    let value=BD.value;
    b=BDRegex.test(value);
    if(BDRegex.test(value)){
        bdUL.innerHTML=`<li><i class="fa-solid fa-circle-check"> </i>Valid Birth Date!</li>`
        bdUL.style.color="#28a745"
    }else{
        bdUL.innerHTML=`
                           <li><i class="fa-solid fa-circle-xmark"></i> Birth Date must be with this form dd/mm/yyyy</li>

        `
        bdUL.style.color="red"
    }
})
mail.addEventListener("input",()=>{
    let value=mail.value;
    m=mailRegex.test(value);
    if(mailRegex.test(value)){
        mailUL.innerHTML=`<li><i class="fa-solid fa-circle-check"> </i>Valid Email!</li>`
        mailUL.style.color="#28a745"
    }else{
        mailUL.innerHTML=`
                           <li><i class="fa-solid fa-circle-xmark"></i> email must start with small letter</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> have only letter and numbers</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> have no space</li>

        `
        mailUL.style.color="red"
    }
})
let passValue;
password.addEventListener("input",()=>{
    value=password.value;
    if(passwordRegex.test(value)){
        psUL.innerHTML=`<li><i class="fa-solid fa-circle-xmark"></i> Confirmation must match the password</li>`
        psUL.style.color="red"
    }else{
        psUL.innerHTML=`
                           <li><i class="fa-solid fa-circle-xmark"></i> password must include 8 characters letters and digits</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> have no space</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> Confirmation must match the password</li>

        `
        psUL.style.color="red"
    }
})
co.addEventListener("input",()=>{
    let confirmValue=co.value
    ps=(passwordRegex.test(confirmValue)&&value==confirmValue);
    if(passwordRegex.test(confirmValue)&&value==confirmValue){
        psUL.innerHTML=`<li><i class="fa-solid fa-circle-check"> </i>Valid Password!</li>`
        psUL.style.color="#28a745"
    }else if(passwordRegex.test(confirmValue)&&value!=confirmValue){
        psUL.innerHTML=`<li><i class="fa-solid fa-circle-xmark"></i> Confirmation must match the password</li>`
        psUL.style.color="red"
    }else{
        psUL.innerHTML=`
                           <li><i class="fa-solid fa-circle-xmark"></i> password must include 8 characters letters and digits</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> have no space</li>
                           <li><i class="fa-solid fa-circle-xmark"></i> Confirmation must match the password</li>

        `
        psUL.style.color="red"
    }
})