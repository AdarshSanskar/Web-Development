function fetchData() {
  return new Promise((resolve, rejcet) => {
    setTimeout(() => {
      let success = true;
      if (success) {
        resolve("Data fetched successfully");
      } else {
        rejcet("Error fetching data");
      }
    }, 4000);
  });
}

let responce = fetchData();
console.log(responce);
