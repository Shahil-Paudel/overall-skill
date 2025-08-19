const registerForm = document.getElementById('registerForm')
registerForm.addEventListener('submit',e =>{//yo submit button ko submit sanga connect inside the form
    e.preventDefault()//yo dina compulsary because without this the page will reload only
    const username = document.getElementById('name').value
    if(fullname===""){
        document.getElementById('nameError').textcontent="Fulname is required"
        document.getElementById('nameError').classList.remove('hidden') //html ko class hidden lai hataidincha
    }//ghar ma gayera form vitra button submit try garni
    //email validation
    const email = document.getElementById('email').value
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(email ===""){
        document.getElementById('emailError').textContent="email is requiord"
    }
})

