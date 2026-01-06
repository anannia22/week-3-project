function fetchUserData(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve({ name: "Anu", role: "Developer" });
      } else {
        reject("Failed to fetch user data");
      }
    }, 1500);
  });
}
