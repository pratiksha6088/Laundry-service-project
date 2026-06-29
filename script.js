document.getElementById("bookingForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let weight = document.getElementById("weight").value;

    let total = weight * 50;

    document.getElementById("message").innerHTML =
        "Thank You " + name +
        "! Your booking is confirmed.<br>Total Amount: ₹" + total;
});