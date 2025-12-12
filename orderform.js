
const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

$(document).ready(function(){
	
	$("#name").focus();
	
	$("#name").focusout(function(){
		var value = $(this).val();

		if (value.length == 0) {
			$("#nameErr").text("Name can not be left blank"); //set text for tag in jquery
			//document.getElementById('nameErr').innerHTML = "Name can not be left blank"; //set text for tag in javascript
			//$("nameErr").val('Name can not be left blank') no work. val(): set value for form only
		} else {
			document.getElementById('nameErr').innerHTML = "";

		}
		
	});
	
	$("#address").focusout(function(){
		var value = $(this).val();

		if (value.length == 0) {

			document.getElementById('addressErr').innerHTML = "Address can not be left blank";
		} else {
			document.getElementById('addressErr').innerHTML = "";

		}
		
	});
	
	$("#city").focusout(function(){
		var value = $(this).val();

		if (value.length == 0) {

			document.getElementById('cityErr').innerHTML = "City can not be left blank";
		} else {
			document.getElementById('cityErr').innerHTML = "";

		}
		
	});
	
	$("#shipaddr").focusout(function(){
		var value = $(this).val();

		if (value.length == 0) {

			document.getElementById('shipaddrErr').innerHTML = "Shipping address can not be left blank";
		} else {
			document.getElementById('shipaddrErr').innerHTML = "";

		}
		
	});
	
	$("#shipcity").focusout(function(){
		var value = $(this).val();

		if (value.length == 0) {

			document.getElementById('shipcityErr').innerHTML = "Shipping city can not be left blank";
		} else {
			document.getElementById('shipcityErr').innerHTML = "";

		}
		
	});
	
	$("#zip").focusout(function(){
		var value = $(this).val();
		if (value.length == 0) {

			document.getElementById('zipErr').innerHTML = "Zip code can not be left blank";
		} else if (isNaN(value)) {
			document.getElementById('zipErr').innerHTML = "Zip code has to be numeric";

		} else if (value.length != 5) {
			document.getElementById('zipErr').innerHTML = "Zip code has to be 5 characters";

		} else {
			document.getElementById('zipErr').innerHTML = "";

		}		
	});
	
	$("#shipzip").focusout(function(){
		var value = $(this).val();
		if (value.length == 0) {

			document.getElementById('shipzipErr').innerHTML = "Shipping zip code can not be left blank";
		} else if (isNaN(value)) {
			document.getElementById('shipzipErr').innerHTML = "Shipping zip code has to be numeric";

		} else if (value.length != 5) {
			document.getElementById('shipzipErr').innerHTML = "Shipping zip code has to be 5 characters";

		} else {
			document.getElementById('shipzipErr').innerHTML = "";

		}		
	});
	
	$("#email").focusout(function(){
		var value = $(this).val();
		var validate = validateEmail(value);
		if (value.length == 0) {

			document.getElementById('emailErr').innerHTML = "Email can not be left blank";
		} else if (validate == null) {
			document.getElementById('emailErr').innerHTML = "Email is invalid";

		} else {
			document.getElementById('emailErr').innerHTML = "";

		}		
	});
	
	$("#email2").focusout(function(){
		var value = $(this).val();
		var validate = validateEmail(value);
		if (value.length == 0) {

			document.getElementById('email2Err').innerHTML = "Email can not be left blank";
		} else if (validate == null) {
			document.getElementById('email2Err').innerHTML = "Email is invalid";

		} else if ( $("#email").val() != value) {
			$("#email2Err").text("Email do not match");
		} else {
			document.getElementById('email2Err').innerHTML = "";

		}		
	});
	
	$("#copy").change(function(){
		if (this.checked) {
			$("#shipaddr").val($("#address").val());
			$("#shipcity").val($("#city").val());
			$("#shipzip").val($("#zip").val());
			//$("shipstate").text($("#state").find(":selected").text());
			var value = $("#state").val();
			$("#shipstate").val(value);
		} else {
			
		}
	});
	
	
	
	var subtotal = 0;
	$(".qty").focusout(function(){
		var value = $(this).val();
		var id = $(this).attr('id');
		var totalid_sltor = "#" + "total" + id;
		var priceid_sltor = "#" + "price" + id;
		var price = $(priceid_sltor).text();
		if (isNaN(value)) {
			$(this).val(0);
			$(totalid_sltor).text(0);
		} else {		
			var total = price * value;
			$(totalid_sltor).text(total);
			subtotal += total;
			subtotal = parseFloat(subtotal.toFixed(2));
			$("#subt").text(subtotal); // https://stackoverflow.com/questions/16608146/multiplication-int-and-floatdouble-in-javascript
		
			var tax = 0;
			if ($("#state").val() == "TX") {
				tax = 0.08 * subtotal;
				tax = parseFloat(tax.toFixed(4));
			}
			$("#tax").text(tax);
			
			var shipping = 0;
			if ($("#state").val() == "TX") {
				shipping = 5.00;
			} else if ( $("#state").val() == "CA" ||  $("#state").val() == "NY") {
				shipping = 20.00;
			} else {
				shipping = 10.00;
			}
			shipping = parseFloat(shipping).toFixed(2);
			$("#ship").text(shipping);
			
			//var ordertotal = subtotal + tax + shipping   cannot run, have to parse again
			var ordertotal = parseFloat(subtotal) + parseFloat(tax) + parseFloat(shipping);
			ordertotal = ordertotal.toFixed(4);
			$("#gTotal").text(ordertotal);
		}
	});
	
	
	
});// JavaScript Document