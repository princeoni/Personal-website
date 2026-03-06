// Welcome button interaction

$("#welcomeBtn").click(function(){

alert("Welcome to my personal website!");

});


// Contact form validation

$("#contactForm").submit(function(e){

e.preventDefault();

let name = $("#name").val();
let email = $("#email").val();

if(name === "" || email === ""){

alert("Please fill all fields");

}else{

alert("Message sent successfully!");

}

});