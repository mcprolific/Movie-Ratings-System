

// arrays to store Movies and Rating code
let movies = [];
let ratings = [];

// function to add a New Movie and Rating
function addMovie(movie, rating) {
    movies.push(movie);
    ratings.push(rating);
}

// function to calculating the average rating code
function getAverageRating(){
    if (ratings.length === 0){
        // console.log("My code will returened back")
        return 0
    }
    let sum = 0;
    for (let a = 0; a < ratings.length; a++) {
        sum = sum + ratings[a];
    }
    return (sum / ratings.length).toFixed(2);
}

// function to get the Hightest Rate Movie code
function getTopMovie(){
    if (ratings.length === 0) {
        console.log("No movies added yet!");
        return "No movies added yet!";
    }
    let maxTop = 0;
    for (let h = 1; h < ratings.length; h++) {
        if (ratings[h]> ratings[maxTop]) {
            maxTop = h;
        }
    }
    return `${movies[maxTop]} (Rating: ${ratings[maxTop]})`;
}

// function to Print a summary of all movies with their rating
function printSummary(){
    console.log("Summary of all movies with their rating");
    for (let p = 0; p < movies.length; p++) {
        console.log(`${movies[p]} | ${ratings[p]}`);
    }
    console.log(`Average Rating of moveie is ${getAverageRating()}`);
    console.log(`Top movie is ${getTopMovie()} `);

}

// This is the code of lines to sort movies by rating

function sortMovies(){
    let show = movies.map((movie, s) => ({
        movie: movie,
        rating: ratings[s],
    }));

    show.sort((x, y) => x.rating - y.rating);

    console.log("Sort the movies by rating (highest to lowest: ")
    show.forEach((sortItem) => {
        console.log(`${sortItem.movie} | ${sortItem.rating}`);
    });
}


addMovie("Jagun Jagun", 87);
addMovie("King of Thieves", 67);
addMovie("Beast of two Worlds", 81);
addMovie("Atugba", 74);
addMovie("Kesari", 91);
addMovie("Ori", 95);

printSummary();
sortMovies();

