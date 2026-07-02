  document.getElementById("heading_one").innerHTML="Ceejay's JavaScript Practice.";
    document.getElementById("heading_two").innerHTML="Goals to Achieve with JavaScript.";
    document.getElementById("heading_three").innerHTML="Finalization.";

    let bc= document.getElementsByClassName("background");
    let c_one= document.getElementsByClassName("container_one"); 
    let c_two= document.getElementsByClassName("container_two");
    let c_three= document.getElementsByClassName("container_three");
    let h_one= document.getElementById("heading_one");
    let h_two= document.getElementById("heading_two");
    let h_three= document.getElementById("heading_three");

    bc[0].style.backgroundColor="pink";
    bc[0].style.border="2px solid black";
    bc[0].style.width="50%";
    bc[0].style.height="100%";
    bc[0].style.padding="40px";
    bc[0].style.borderRadius="20px";
    bc[0].style.itemAlign="centre";
    bc[0].style.margin="auto";

    c_one[0].style.backgroundColor="maroon";
    c_one[0].style.color="lightgrey";
    h_one.style.color="white";
    c_two[0].style.backgroundColor="lightgray";
    h_two.style.color="black";
    c_three[0].style.backgroundColor="lightblue";
    h_three.style.color="black";