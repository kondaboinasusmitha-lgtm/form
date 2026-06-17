const validateForm = (event) => {
    event.preventDefault();

    let username = event.target.username
    let password = event.target.password
    let error = document.getElementById("error")
    
    if(username.value === "" && password.value === ""){
      error.innerHTML="please enter the credintials"
      username.style.borderColor="red"
      password.styel.borderColor="red"
      return
   
    }

    if (username.value === "") {
        error.innerHTML = "Please enter username"
        username.style.borderColor = "red"
        return
    }
    if (password.value === "") {
        error.innerHTML = "Please enter password"
        password.style.borderColor = "red"
        return
    }
    
    
}