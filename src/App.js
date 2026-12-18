import "./App.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Review from "./components/Review";

const cinema = {
  name: "CinemaPlus",
  address: "Baku, Absheron, and wider Azerbaijan",
  rating: 4.4,
    movies: [
    {
      name: "10 Things I Hate About You",
      genre: "Romantic Comedy",
      rejissor: "Gil Junger",
      imdb: 7.3,
      finance: 60,
      description:
        "To date the girl he likes, a new student pays a bad boy to take out her sharp-tongued older sister.",
      img: "https://upload.wikimedia.org/wikipedia/en/9/95/10_Things_I_Hate_About_You_film.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    },
    {
      name: "Charlie and the Chocolate Factory",
      genre: "Fantasy",
      rejissor: "Tim Burton",
      imdb: 6.7,
      finance: 475,
      description:
        "Five lucky children win a tour of Willy Wonka's magical chocolate factory.",
      img: "https://m.media-amazon.com/images/M/MV5BNjcxMjg1Njg2NF5BMl5BanBnXkFtZTcwMjQ4NzMzMw@@._V1_.jpg",
    },
    {
      name: "How to Lose a Guy in 10 Days",
      genre: "Romantic Comedy",
      rejissor: "Donald Petrie",
      imdb: 6.5,
      finance: 177,
      description:
        "A magazine writer tries to drive a guy away in 10 days, while he tries to win her over in the same time.",
      img: "https://upload.wikimedia.org/wikipedia/en/0/07/HowToLoseAGuyimp.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    },
  ],
  reviews: [
    { id: 1, username: "Nuray", comment: "Very comfortable seats and great sound" },
    { id: 2, username: "Ismayil", comment: "Nice cinema." },
    { id: 3, username: "Fatime", comment: "Best place to watch a movie in the city." },
  ],
};

function App() {
  return (
    <div className="app">
      <Navbar
        name={cinema.name}
        address={cinema.address}
        rating={cinema.rating}
      />
      <ProductList movies={cinema.movies} />
      <Review reviews={cinema.reviews} />
    </div>
  );
}

export default App;