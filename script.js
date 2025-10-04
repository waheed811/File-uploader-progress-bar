// script.js
document.getElementById('uploadBtn').addEventListener('click', () => {
  const fileInput = document.getElementById('fileInput');
  const file = fileInput.files[0];

  if (!file) {
    alert('Please select a file first.');
    return;
  }

  const xhr = new XMLHttpRequest();
  const progressBar = document.getElementById('progressBar');
  const statusText = document.getElementById('statusText');

  // Progress event
  xhr.upload.addEventListener('progress', (e) => {
    if (e.lengthComputable) {
      const percent = Math.round((e.loaded / e.total) * 100);
      progressBar.style.width = percent + '%';
      statusText.textContent = `Uploading: ${percent}%`;
    }
  });

  // On complete
  xhr.addEventListener('load', () => {
    if (xhr.status === 200) {
      progressBar.style.width = '100%';
      statusText.textContent = 'Upload complete!';
    } else {
      statusText.textContent = 'Upload failed.';
    }
  });

  // On error
  xhr.addEventListener('error', () => {
    statusText.textContent = 'Upload error.';
  });

  // Simulate an actual POST request to server
  xhr.open('POST', 'https://httpbin.org/post'); // Replace with your backend URL
  const formData = new FormData();
  formData.append('file', file);
  xhr.send(formData);
});
