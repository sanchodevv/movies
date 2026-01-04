fetch("https://yts.mx/api/v2/list_movies.json")
    .then((res) => res.json())
    .then((result) => getAllData(result));

const main = document.getElementById("main");

const searchBtn = document.getElementById("searchBtn");

const shortTitle = (str) => {
    return str.slice(0, 8) + "...";
};

const getAllData = (data) => {
    if (!data.data.movie_count) {
        alert("bunday kino yoq");
    } else {
        data.data.movies.map((item) => {
            const col = document.createElement("div");
            col.classList.add("col-3");
            const card = document.createElement("div");
            card.classList.add("card");

            const img = document.createElement("img");
            img.classList.add("card-img-top");
            img.setAttribute("src", item.large_cover_image);

            const cardBody = document.createElement("div");
            cardBody.classList.add("card-body");

            const title = document.createElement("h4");
            title.textContent = shortTitle(item.title);
            title.classList.add("card-title");

            cardBody.appendChild(title);

            card.appendChild(img);
            card.appendChild(cardBody);

            col.appendChild(card);

            main.appendChild(col);
        });
    }
};

const searchInput = document.getElementById("find");

const janr = document.getElementById("janr")

searchBtn.addEventListener("click", () => {
    main.textContent = "";

    let url = "https://yts.mx/api/v2/list_movies.json";

    if (searchInput.value && janr.value) {
        url = url + `?query_term=${searchInput.value}&genre=${janr.value}`;
    } else if (searchInput.value) {
        url = url + `?query_term =${searchInput.value}`;
    } else if (janr.value) {
        url = url + `?genre=${janr.value}`;
    }

    fetch(url)
        .then((res) => res.json())
        .then((data) => getAllData(data));
});
const btn = document.querySelector(".btn-group")
btn.addEventListener("click", () => {
     data.data.movies.map((item) => {
         const col = document.createElement("div");
         col.classList.add("col-3");
         const card = document.createElement("div");
         card.classList.add("card");

         const img = document.createElement("img");
         img.classList.add("card-img-top");
         img.setAttribute("src", item.large_cover_image);

         const cardBody = document.createElement("div");
         cardBody.classList.add("card-body");
        
         

         cardBody.appendChild(title);

         card.appendChild(img);
         card.appendChild(cardBody);

         col.appendChild(card);

         main.appendChild(col);
     });
})