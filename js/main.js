function validation(){


    let email= document.getElementById("email").value;
    let result= document.getElementById("result");
    let input= document.getElementById("email");

    if(email==""){
        result.innerHTML="please enter your email";
        result.style.color="red";
        input.style.border="2px solid red";
        return false;
    }else if(email.indexOf("@",3)==-1 || email.indexOf(".com")==-1){
        result.innerHTML="enter your emaul correctly";
        result.style.color="red";
        input.style.border="2px solid red";
        return false;
    }
    
}