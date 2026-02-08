async function sendData() {
  const country = document.getElementById("country");
  const lname = document.getElementById("lname");
  const fname = document.getElementById("fname");
  console.log(country.value, lname.value, fname.value);


  const res = await fetch("http://localhost:5000", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ fname: fname.value, lname: lname.value, country: country.value }),
    // body: JSON.stringify({a:1,b:"Textual content"})

  })
    .then((res) => res.json())
    .then((res) => {
    //   console.log(res);
    })
    // .catch((err) => {
    //   console.log(err);
    // });
}
