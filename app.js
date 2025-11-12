let fetchLink;

const authorization =
  "0CF7CxJP2sRAmrXAOb5lPifwhJr7xtBaeAM4LbBZDNwA5Jz01av3vSqC";
const gallery = document.querySelector(".gallery");
const form = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-input");
const more = document.querySelector(".more");
let searchValue;
let page = 1;
// let url = "https://api.pexels.com/v1/curated?per_page=15&page=1";

more.addEventListener("click", loadMore);
searchInput.addEventListener("input", updateInput);

async function fetchApi(url) {
  const res = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: authorization,
    },
  });

  // return res;
  const data = await res.json();

  return data;
}
// fetchApi("https://api.pexels.com/v1/curated?per_page=15&page=1").then(
//   (kalith) => console.log(kalith)
// );

// console.log(fetchApi(url));
// fetchApi(url).then((afthab) => console.log(afthab));

function generatePictures(data) {
  // console.log(data.photos);
  data.photos.forEach((photo) => {
    // console.log(photo);
    const galleryImg = document.createElement("div");
    galleryImg.classList.add("gallery-img");
    galleryImg.innerHTML = `
    <div class="gallery-info">
     <p>${photo.photographer}</p>
     <a href="${photo.src.original}" target="_blank">Download</a>
    </div>
    <img src="${photo.src.original}" />
    `;
    gallery.appendChild(galleryImg);
  });
}

async function curatedPhotos() {
  fetchLink = "https://api.pexels.com/v1/curated?per_page=15&page=1";

  const data = await fetchApi(fetchLink);
  generatePictures(data);
  console.log(searchValue);
}

curatedPhotos();

function updateInput(event) {
  // console.log(event.target.value);
  searchValue = event.target.value;
  // console.log(searchValue);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  // console.log("form submit");
  searchPhotos(searchValue);
});

function clear() {
  gallery.innerHTML = "";
  searchInput.value = "";
}
async function searchPhotos(query) {
  clear();
  fetchLink = `https://api.pexels.com/v1/search?query=${query}+query&per_page=15&page=1`;

  const data = await fetchApi(fetchLink);
  console.log(searchValue);
  generatePictures(data);
}

async function loadMore() {
  // page = page + 1;
  page++;
  if (searchValue) {
    fetchLink = `https://api.pexels.com/v1/search?query=${searchValue}+query&per_page=15&page=${page}`;
  } else {
    fetchLink = `https://api.pexels.com/v1/curated?per_page=15&page=${page}`;
  }

  const data = await fetchApi(fetchLink);
  generatePictures(data);

  // console.log(fetchApi(fetchLink));
  // console.log(await fetchApi(fetchLink));

  // let fetchedData;
  // fetchApi(fetchLink).then((data) => {
  //   fetchedData = data;
  //   generatePictures(fetchedData);
  // });
}
