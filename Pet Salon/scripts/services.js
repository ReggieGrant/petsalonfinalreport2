// Constructor function
function Service(name, price, description) {
  this.name = name;
  this.price = price;
  this.description = description;

}

//let service1 = new Service("Bath, includes shampoo & towerl dry", 75);
//console.log(service1);

//let service2 = new Service("nail trimming", 50);
//console.log(service2);

$(document).ready(function () {
  // the user clicked register services button -
  // we will catch the click action to manipulate the information

  // selsct the form by using jquery
  $("#serviceRegistration").on("submit", function () {
    // get the values
    // validate the values
    // print/save the info
    // notify the user
    // clear the form 
    const serviceName = $("#serviceName").val().trim();
    const serviceDescription = $("#serviceDescription").val();
    const servicePrice = $("#servicePrice").val();

    console.log(` ${serviceName}, ${serviceDescription}, ${servicePrice}`);

    if (!serviceName || !serviceDescription || servicePrice <= 0) {
      alert("All fields are required and price must be greater than 0");

      // assignment 1 

      return;

    } else {

      alert("Information is being recieved");
    }

    $("#serviceRegistration")[0].reset();



  });

});





$('#serviceForm').on('submit', function (e) {
  e.preventDefault(); // Prevent form submission

  let isValid = true;

  // Grab input fields
  const $name = $('#serviceName');
  const $price = $('#servicePrice');
  const $description = $('#serviceDescription');

  // Reset borders
  $name.css('border', '');
  $price.css('border', '');
  $description.css('border', '');

  // Check for empty fields and highlight
  if ($name.val().trim() === '') {
    $name.css('border', '2px solid red');
    isValid = false;
  }
  if ($price.val().trim() === '') {
    $price.css('border', '2px solid red');
    isValid = false;
  }
  if ($description.val().trim() === '') {
    $description.css('border', '2px solid red');
    isValid = false;
  }

  // If valid, create Service object and reset form
  if (isValid) {
    const newService = new Service($name.val(), parseFloat($price.val()), $description.val());

    // You can now push newService to an array or display it
    console.log('Service registered:', newService);

    // Clear form
    $('#serviceForm')[0].reset();

    // Remove red borders
    $name.css('border', '');
    $price.css('border', '');
    $description.css('border', '');
  }
});