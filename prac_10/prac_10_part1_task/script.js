// ---------- Fetch API Example with Delay ----------
fetch('data.json')
  .then(response => response.json())
  .then(data => {
    // simulate delay
    setTimeout(() => {
      let table = document.getElementById('fetchTable');
      table.innerHTML = "<tr><th>ID</th><th>Name</th><th>Marks</th><th>Grade</th></tr>";

      data.forEach(student => {
        let row = `<tr ${student.marks > 90 ? 'class="highlight"' : ''}>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.marks}</td>
          <td>${student.grade}</td>
        </tr>`;
        table.innerHTML += row;
      });
    }, 1500); // delay of 1.5 seconds
  })
  .catch(error => console.error('Fetch Error:', error));

// Rahul Malani
// ---------- jQuery AJAX Example ----------
$.getJSON('data.json', function(data) {
  let table = $('#jqueryTable');
  table.append("<tr><th>ID</th><th>Name</th><th>Marks</th><th>Grade</th></tr>");

  $.each(data, function(index, student) {
    let rowClass = student.marks > 90 ? 'highlight' : '';
    table.append(`<tr class="${rowClass}">
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.marks}</td>
      <td>${student.grade}</td>
    </tr>`);
  });
}).fail(function() {
  console.log("Error loading JSON data with jQuery.");
});
