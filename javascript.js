"use strict";
const API_KEY = "4ce86788394d29b2bc16527453f22ba6";
const popularCarousel = document.querySelector(".popular-carousel");
const heroCarousel = document.querySelector(".hero-carousel");
const categorySelect = document.querySelector("#categorySelect");
const genre = document.querySelectorAll(".genre");
const action = document.querySelector(".action");
const adventure = document.querySelector(".adventure");
const animation = document.querySelector(".animation");
const comedy = document.querySelector(".comedy");
const crime = document.querySelector(".crime");
const documentary = document.querySelector(".documentary");
const fantastique = document.querySelector(".fantastique");
const drama = document.querySelector(".drama");
const horror = document.querySelector(".horror");
const movieFutureBack = document.querySelector(".movie-future");
const movieFuture = document.querySelector(".movie-future-info");
const movieFuturePoster = document.querySelector(".movie-future-poster");
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".btn--close-modal");

// Menu Nav
const topSection = document.querySelector(".hero");
const nav = document.querySelector(".nav");
const menu = document.querySelector(".nav__links");
const menuLinks = document.querySelectorAll(".nav__link");
const navbarToggle = document.querySelector(".navbar-toggle");
const allSection = document.querySelectorAll("section");

// Movies Genre Object
const genres = {
  action: 28,
  adventure: 12,
  animation: 16,
  comedy: 35,
  crime: 80,
  documentary: 99,
  drama: 18,
  fantastique: 14,
  horror: 27,
  sciFi: 878,
};

// Find Genre Title By ID
const selectGenreMovie = function (id) {
  const genreName = Object.keys(genres).find((key) => genres[key] === id);
  return genreName;
};

// Get Movies Categories
const getMoviesByCategory = async function (category) {
  try {
    // ⚠️ Détruire le slick AVANT de vider le contenu
    if ($(".popular-carousel").hasClass("slick-initialized")) {
      $(".popular-carousel").slick("unslick");
    }
    popularCarousel.innerHTML = "";

    // Affiche un liste par categorie
    const resp = await fetch(
      `https://api.themoviedb.org/3/movie/${category}?api_key=${API_KEY}`
    );

    if (!resp.ok) {
      throw new Error(`Erreur HTTP : ${resp.status}`);
    }

    const data = await resp.json();
    //return data.results;
    displayCategoMovies(data.results);
  } catch {
    console.error("Error On getMoviesByCategory :", error);
  }
};

// **** Get Movie of the month ****/
/*********************************/
const getMonthMovie = async function (mov) {
  try {
    //pour afficher un film en particulier
    const resp = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        mov
      )}`
    );

    if (!resp.ok) {
      throw new Error(`Erreur HTTP : ${resp.status}`);
    }

    const data = await resp.json();
    const title = document.createElement("h2");
    const movieTxt = document.createElement("p");
    const movieInfo = document.createElement("span");
    const result = data.results[0];
    const movieImg = `
    <div class="img imgShowModal">
      <img src="https://image.tmdb.org/t/p/w500${result.poster_path}"></img>
    </div>    
     `;
    const futureCta = `
        <div class="movie-future-cta">
              <button class="btnShowModal" data-id="1242898">Trailer</button>
            </div>
        `;

    movieFutureBack.style.background = `url(https://image.tmdb.org/t/p/w1280${result.backdrop_path}) no-repeat`;
    movieFuture.appendChild(title);
    movieFuture.appendChild(movieTxt);
    movieFuture.appendChild(movieInfo);
    movieFuturePoster.insertAdjacentHTML("beforeend", movieImg);
    movieFuturePoster.insertAdjacentHTML("beforeend", futureCta);

    title.textContent = `${result.original_title}`;
    movieTxt.textContent = `${result.overview}`;
    movieInfo.textContent = `IMDb: ${result.vote_average} (${
      result.vote_count
    }) | Release Date: ${result.release_date} | Origin Lang: ${
      result.original_language
    } | ${selectGenreMovie(result.genre_ids[0])}`;
  } catch (error) {
    console.log("Error On getMonthMovie :", error);
  }
};

getMonthMovie("Predator: Badlands");
/************************************************/

// **** Display Movie Poster + Info ****/
const moviePosterInfo = function (movie, section) {
  const html = `
   <div class="movie-info">
    <div class="img imgShowModal" data-id="${movie.id}">
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" />
    </div>
    <div class="movie-txt">
      <h3>${movie.original_title}</h3>
      <p>${truncateText(movie.overview, 100)}</p>
      <button class="btnShowModal" data-id="${movie.id}">Trailer</button>
    </div>
  </div>
`;
  section.insertAdjacentHTML("beforeend", html);
};

// **** Display Popular Movies By Select Input ****/
const displayCategoMovies = function (data) {
  data.map((mov) => {
    moviePosterInfo(mov, popularCarousel);
  });
  displayCarouselMovies();
};

// Display Popular Carousel movies
const displayCarouselMovies = function () {
  $(".popular-carousel").slick({
    infinite: true,
    autoplaySpeed: 4000,
    slidesToShow: 5,
    slidesToScroll: 5,
    dots: true,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1050,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
};
// Display Hero Carousel movies
// ***** Jquery Carousels*******
const displayCarouselHero = function () {
  $(".hero-carousel").slick({
    infinite: true,
    autoplaySpeed: 6000,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: true,
    autoplay: true,
    arrows: false,
  });

  $(".hero-carousel .slick-prev").insertBefore(
    $(".hero-carousel").children().last()
  );
};

// Display Hero Movie Poster + info
const heroPosterInfo = function (movie, section) {
  const html = `
    <div class="hero-info">
      <div class="img">
        <img src="https://image.tmdb.org/t/p/original${movie.backdrop_path}" />
      </div>
      <div class="hero-txt">
        <h2>${movie.original_title}</h2>
        <p>${movie.overview}</p>
        <button class="btnShowModal" data-id="${movie.id}">Trailer</button>
      </div>
    </div>
  `;
  section.insertAdjacentHTML("beforeend", html);
};

// **** Display Hero Movies ****/
const displayHeroMovies = function (data, section) {
  data.map((mov) => {
    heroPosterInfo(mov, section);
  });

  displayCarouselHero();
};

// Display Movies by Genre
const getHeroMoviesByGenre = async function (genreId, section) {
  try {
    const resp = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
    );

    if (!resp.ok) throw new Error(`HTTP error: ${resp.status}`);

    const data = await resp.json();

    // display poster and background imgs
    displayHeroMovies(data.results, section);
  } catch (error) {
    console.error("Error On getHeroMoviesByGenre :", error);
  }
};

// Display Movies by Genre
const getMoviesByGenre = async function (genreId, section) {
  try {
    const resp = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
    );

    if (!resp.ok) throw new Error(`HTTP error: ${resp.status}`);

    const data = await resp.json();

    // display poster and background imgs
    getMoviesPoster(data.results, section);
  } catch (error) {
    console.error("Error On getMoviesByGenre :", error);
  }
};

// Get data to display On Poster
const getMoviesPoster = function (data, section) {
  data.map((data) => {
    moviePosterInfo(data, section);
  });
};

// **** Display all Sections with movies ****/
const displayMovieSections = function () {
  const genreMap = {
    action,
    adventure,
    animation,
    comedy,
    crime,
    documentary,
    drama,
    fantastique,
    horror,
  };

  // Display Movies on Hero Section
  getHeroMoviesByGenre(genres["action"], heroCarousel);

  // Display Movies on sections
  for (const [key, section] of Object.entries(genreMap)) {
    const genreId = genres[key];
    if (genreId && section) {
      getMoviesByGenre(genreId, section);
    }
  }
};

displayMovieSections();

// Limit max text
function truncateText(text, maxLength) {
  if (text.length > maxLength) {
    return text.slice(0, maxLength) + "...";
  }
  return text;
}

// I can change by (popular, top_rated, upcoming, now_playing, lastest)
getMoviesByCategory("popular");

categorySelect.addEventListener("change", function () {
  getMoviesByCategory(this.value);
});

$(window).on("resize", function () {
  $(".hero-carousel").slick("setPosition");
});

///////////////////////////////////////
// Modal window
const openModal = async function (e) {
  e.preventDefault();

  const movieId = e.target.dataset.id;
  if (!movieId) return;

  try {
    // 🔹 Fetch info details to get movie title
    const movieResp = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=en-US`
    );
    const movieData = await movieResp.json();

    // 🔹 Fetch videos (trailers)
    const videoResp = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`
    );
    const videoData = await videoResp.json();

    // 🔹 Find a video YouTube with type "Trailer"
    const trailer = videoData.results.find(
      (vid) => vid.type === "Trailer" && vid.site === "YouTube"
    );

    const modalHeader = document.querySelector(".modal__header");
    const modalContent = document.querySelector(".modal__content");

    // empty modal before change new content Video
    modalHeader.innerHTML = "";
    modalContent.innerHTML = "";

    // Add movie title on header
    const title = document.createElement("h2");
    title.textContent = movieData.title;
    modalHeader.appendChild(title);

    // Add video or message fallback
    if (trailer) {
      const iframe = document.createElement("iframe");
      iframe.width = "100%";
      iframe.height = "400";
      iframe.src = `https://www.youtube.com/embed/${trailer.key}?autoplay=1`;
      iframe.frameBorder = "0";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      modalContent.appendChild(iframe);
    } else {
      modalContent.innerHTML = "<p>No trailer available 😢</p>";
    }

    // 🔹 Affiche la modale
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
  } catch (error) {
    console.error("Error fetching trailer:", error);
  }
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
  // Stop  video
  document.querySelector(".modal__header").innerHTML = "";
  document.querySelector(".modal__content").innerHTML = "";
};

// Délégation d'événement qui fonctionne avec Slick
document.addEventListener("click", function (e) {
  // Cible bouton ou image
  const target = e.target.closest(".btnShowModal, .imgShowModal");
  if (!target) return;

  openModal({
    preventDefault: () => {},
    target: target,
  });
});

btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

/*************************************************** */
/*************************************************** */
/* Sticky */

/* Fade Menu*/
const fadeMenu = function (entries) {
  const [entry] = entries;
  if (!entry.isIntersecting) {
    // nav.style.opacity = 0;
    nav.style.transform = "translateY(-40px)";
  } else {
    nav.style.transform = "translateY(0)";
  }
};

const fadeMenuObserver = new IntersectionObserver(fadeMenu, {
  roor: null,
  threshold: 0.3,
});

fadeMenuObserver.observe(nav);

// Show And Remove sticky menu
const stickyNav = function (entries) {
  const [entry] = entries;
  console.log(entry);
  if (!entry.isIntersecting) {
    nav.style.transform = "translateY(0)";
    nav.classList.add("sticky");
  } else {
    nav.classList.remove("sticky");
  }
};

const headerObserver = new IntersectionObserver(stickyNav, {
  roor: null,
  threshold: 0.2,
});

headerObserver.observe(topSection);

// *** Menu *** /

/* Function to give the target-section */
const selectedSection = function (id) {
  const targetSection = document.querySelector(id);
  //console.log(targetSection);
  const top = targetSection.getBoundingClientRect().top + window.pageYOffset;
  window.scrollTo({
    top: top - 120,
    behavior: "smooth",
  });
  // Close menu mobile
  menu.classList.remove("expanded");
};

/* Add the actions to the big menu */
menuLinks.forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    menuLinks.forEach((el) => el.classList.remove("activeSection"));
    item.classList.add("activeSection");
    const id = e.target.getAttribute("href");
    selectedSection(id);
  });
});

/* Roll Over Link*/
menu.addEventListener("mouseover", function (e) {
  if (e.target.classList) {
    e.target.classList.add("active");
  }
});

menu.addEventListener("mouseout", function (e) {
  if (e.target.classList) {
    e.target.classList.remove("active");
  }
});

// Menu Mobile
navbarToggle.addEventListener("click", function (e) {
  e.preventDefault();
  const expanded = navbarToggle.getAttribute("aria-expanded") === "true";
  navbarToggle.setAttribute("aria-expanded", !expanded);
  menu.classList.toggle("expanded");
});

// Reveal sections + Add Menu color
const removeSelection = function () {
  menuLinks.forEach((section) => {
    section.classList.remove("activeSection");
  });
};

allSection.forEach(function (section) {
  section.classList.add("section--hidden");
});
