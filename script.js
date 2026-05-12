function add(){
    var name = document.getElementById("name").value
    var pwd = document.getElementById("pwd").value

    if(name==="vasan"){
        document.getElementById("r1").innerHTML=""
        if(pwd==="123"){             
            document.getElementById("r3").innerHTML="login successfully".fontcolor('green')        
             location.href="./admin.html"
        }
        else{
            document.getElementById("r2").innerHTML="wrong password".fontcolor('red')           
        }
    }
    else{        
        document.getElementById("r1").innerHTML="invalid user name".fontcolor("red")
    }



    // if(name==="raj"){
    //     document.getElementById("r1").innerHTML=""
    //     if(pwd==="111"){
    //         document.getElementById("r3").innerHTML="login successfully".fontcolor('green')
    //         location.href="./page2.html"
    //     }
    //     else{
    //         document.getElementById("r2").innerHTML="wrong password".fontcolor('red')
    //     }
    // }
    // else{
    //     document.getElementById("r1").innerHTML="invalid user name".fontcolor("red")
    // }

}