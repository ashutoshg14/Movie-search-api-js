const API_KEY = "33a96cd9";
const btn = document.querySelector(".btn");
const input = document.querySelector("#movies");
let card = document.querySelector(".card")

btn.addEventListener("click",async() => {
    const moviesName = input.value.trim();
    if(moviesName === "") {
        card.innerHTML = '<h1 style="color:hotpink;">Please Enter Search Movies</h1>';
        return;
    }
    getmovies(moviesName)
});

function createcard(moviesDetails) {
    const div = document.createElement("div");
        div.classList.add("moviescard");
        div.innerHTML =`
        <img src="${moviesDetails.Poster}" alt="">
                <div class="moviesDetails">
                    <h1>${moviesDetails.Title}</h1>
                    <p class="rating">Ratings :<span>${moviesDetails.Ratings[0].Value}</span></p>
                    <a href="">${moviesDetails.Genre}</a>
                    <p>Released :<span>${moviesDetails.Released}</span></p>
                    <p>Duration :<span>${moviesDetails.Runtime}</span></p>
                    <p>Description :<span>${moviesDetails.Plot}</span></p>
                    <p>Language :<span>${moviesDetails.Language}</span></p>
                    <p>Year: <span>${moviesDetails.Year}</span></p>

                    
            </div>`;
            const card = document.querySelector(".card");
            card.innerHTML = "";
            input.value = "";
            card.appendChild(div); 
}

async function getmovies(moviesname) {
    try {
        const URl = `https://www.omdbapi.com/?i=tt3896198&apikey=${API_KEY}&t=${moviesname}`;
        const res = await axios.get(URl);
        // createcard(res.data); 
        if(res.data.Response === "False") {
            card.innerHTML = `<h1 style= "color:#D968C6;"> ${res.data.Error}</h1>`;
            input.value = "";
            return;
        }
        createcard(res.data);
        input.value = "";

    }catch(err) {
        card.innerHTML = "<h1 style='color:red;'>Can't find this movies</h1>";
        console.log("Error",err)
    }
}
