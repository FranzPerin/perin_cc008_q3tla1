document.getElementById('enrollForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const course = document.getElementById('course').value;
  const errorMsg = document.getElementById('errorMsg');

  errorMsg.textContent = '';

  if (!name || !email || !course) {
    errorMsg.textContent = 'Please fill out all fields.';
    return;
  }

  const query = new URLSearchParams({ name, email, course });
  window.location.href = `output.html?${query.toString()}`;
});