function getStudentName() {
  const name = prompt("Please enter your name:");
  if (name) {
    alert(`Welcome, ${name}!`);
    console.log("Student Name:", name);

    const msg = document.getElementById("message");
    msg.textContent = `Hello, ${name}! Here’s your dashboard.`;

    const dynamicContent = document.getElementById("dynamicContent");
    dynamicContent.innerHTML = `
      <h2>Profile for ${name}</h2>
      <p>Status: Active Student</p>
      <p>Department: Computer Science</p>
    `;
  } else {
    alert("Name not entered!");
  }
}
