document.getElementById("btn").addEventListener("click", getJoke);

function getJoke() {
  fetch("https://v2.jokeapi.dev/joke/Any?amount=3")
    .then(function (response) {
      return response.json();
    })
  
    
    .then(function (data) {
      var joke = data.jokes[Math.floor(Math.random() * data.jokes.length)];

      if (joke.type === "single") {
       let steup= document.getElementById("setup")
       steup.innerText = joke.joke;
       let punchline= document.getElementById("punchline")
       punchline.innerText = "";
      } else {
        document.getElementById("setup")
        setup.innerText = joke.setup;
        document.getElementById("punchline")
        punchline.innerText = joke.delivery;
      }
    })
    .catch(function () {
      document.getElementById("setup")
      setup.innerText = "Could not load a joke.";
      document.getElementById("punchline")
      punchline.innerText = "Please try again.";
    });
}
