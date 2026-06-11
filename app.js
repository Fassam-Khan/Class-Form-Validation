// console.log("Hi I am working >>");

let exampleInputEmail1 = document.getElementById("exampleInputEmail1")
let exampleInputEmail2 = document.getElementById("exampleInputEmail2")
let form2 = document.getElementById("form2")
let form3 = document.getElementById("form3")




console.log("form 3 " , form3);


let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

function functThroughHtml(e) {
    e.preventDefault()


    try {
        let email = exampleInputEmail1.value

        if(emailRegex.test(email)){
            console.log("Form Submitted Successfully");
        }

        if(!emailRegex.test(email)){
            console.log("Invalid Email");
        }
        
    } catch (error) {
        
    }


}



function form2Func(e) {
    e.preventDefault()

    try {
        let email = exampleInputEmail2.value

        if(emailRegex.test(email)){
            console.log("Form Submitted Successfully");
        }

        if(!emailRegex.test(email)){
            console.log("Invalid Email");
        }
        
    } catch (error) {
        
    }
    
}



function form3Func(e) {
    e.preventDefault()

    try {
        let email = exampleInputEmail3.value

        if(emailRegex.test(email)){
            console.log("Form Submitted Successfully");
        }

        if(!emailRegex.test(email)){
            console.log("Invalid Email");
        }
        
    } catch (error) {
        
    }
    
}

form2.onsubmit = form2Func


form3.addEventListener("click", form3Func)





