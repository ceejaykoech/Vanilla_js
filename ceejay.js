 document.getElementById("heading_one").innerHTML="Ceejay's JavaScript Practice.";
    document.getElementById("heading_two").innerHTML="Goals to Achieve with JavaScript.";
    document.getElementById("heading_three").innerHTML="Finalization.";

    let bc= document.getElementsByClassName("background");
    bc[0].style.backgroundColor="pink";
    let c_one= document.getElementsByClassName("container_one"); 
    let c_two= document.getElementsByClassName("container_two");
    let c_three= document.getElementsByClassName("container_three");
    let h_one= document.getElementById("heading_one");
    let h_two= document.getElementById("heading_two");
    let h_three= document.getElementById("heading_three");


    c_one[0].style.backgroundColor="maroon";
    c_one[0].style.color="lightgrey";
    h_one.style.color="white";
    c_two[0].style.backgroundColor="lightgray";
    h_two.style.color="black";
    c_three[0].style.backgroundColor="lightblue";
    h_three.style.color="black";

