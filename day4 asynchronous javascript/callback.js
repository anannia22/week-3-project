function loadData(callback) {
  setTimeout(() => {
    callback("Data loaded successfully");
  }, 1500);
}

function displayData(message) {
  console.log(message);
}

loadData(displayData);
