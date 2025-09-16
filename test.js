function updateContent(value, elementId) {
    if(elementId==='nameError'){
    var valname = /^[a-zA-Z\s]+$/;
    if(!((valname.test(value))&&(value.length>=5))){
        var x=document.getElementById("nameError");
        x.style.color="red";
        document.getElementById("nameError").innerHTML="The length of the name should be a minimum of 5 characters and only alphabets and spaces are allowed";
        return true;
    }
    else{
        var x=document.getElementById("nameError");
        x.style.color="black";
        document.getElementById("nameError").innerHTML="Valid user name";
    }
}
    if(elementId==='mailError')
        {
            var valemail = /^[^\s@]+@[a-z]+\.[a-z]+$/;
            if(!(valemail.test(value)))
                {
                    var x=document.getElementById('mailError');
                    x.style.color="red";
                    document.getElementById('mailError').innerHTML="Please enter valid email";
                    return true;
                }
                else{
                    var x=document.getElementById('mailError');
                    x.style.color="black";
                    document.getElementById('mailError').innerHTML="Valid email";
                }

        }
        if(elementId==='passError')
            {
                var valpass = /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[!@#$%^&*]).{8,}$/;
                if(!((valpass.test(value) && value.length >= 8))){
                    var x=document.getElementById('passError');
                    x.style.color="red";
                    document.getElementById('passError').innerHTML="Password should be atleast 8 characters,one uppercase letter,one lowercase letter, one digit and one special character among !@#$%^&*";
                    return true;
                }
                else{
                    var x=document.getElementById('passError');
                    x.style.color="black";
                    document.getElementById('passError').innerHTML="Valid password";
                }

            }
}
function validate()
{
    if ((document.getElementById('nameError').innerHTML==="Valid user name") &&
        (document.getElementById('mailError').innerHTML==="Valid email") &&(document.getElementById('passError').innerHTML==="Valid password"))
        {
        alert('Registration successful');
        document.getElementById('username').value = '';
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
        document.getElementById("nameError").innerHTML="Please enter your username";
        document.getElementById('mailError').innerHTML="Please enter your email"
        document.getElementById('passError').innerHTML="Please enter your password";
        return true;
    } else {
        updateContent(document.getElementById("username").value,'nameError');
        updateContent(document.getElementById("email").value,'mailError');
        updateContent(document.getElementById("password").value,'passError');
        alert('Please input the rquired fields');
        return false;
    }
}