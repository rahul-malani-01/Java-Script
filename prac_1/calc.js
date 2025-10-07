function combine() {
  let first = document.getElementById("firstName").value.trim();
  let last = document.getElementById("lastName").value.trim();
  document.getElementById("result").innerHTML = "Full Name: " + first + " " + last;
}
