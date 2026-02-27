import movies from "../data/film.js";




// Liste des films 
export const getMovies = (req, res) => {
    res.status(200).json({ movies: movies });
};

// Creation films

export const createMovies = (req, res) => {
    //gestion des erreurs
    try {
        //  validations 
        if(!req.body.title || req.body.title.trim() === ""){
            return res.status(400).json({message: "Mets le titre frere ça ne doit pas etre vide"});
        }

        if(req.body.rating && (req.body.rating < 0 || req.body.rating > 10)){
            return res.status(400).json({message: "tu dois noter entre 0 et 10"});
        }

        const newFilm = {
            id: movies.length + 1,
            title: req.body.title,
            year: req.body.year,
            director: req.body.director,
            genres: req.body.genres,
            rating: req.body.rating
        };

        movies.push(newFilm);
        res.status(201).json({ message: "Film créé avec succès", film: newFilm });

    } catch (error) {
        console.error(error); 
        res.status(500).json({ message: "Erreur interne du serveur." });
    }
};

// Modification films 
export const updateMovies = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const movie = movies.find(p => p.id === id);

       
        if (!movie) {
            return res.status(404).json({ message: "Film non trouvé" });
        }

 
        if (!req.body.title && req.body.title.trim() === "") {
            return res.status(400).json({ message: "boumou vide" });
        }

        if (!req.body.rating  && (req.body.rating < 0 || req.body.rating > 10)) {
            return res.status(400).json({ message: "La note doit être entre 0 et 10" });
        }

    
        const index = movies.indexOf(movie);
        movies[index] = { ...movie, ...req.body, id: id };
        
        res.status(200).json({  message: "Film mis à jour avec succès", film: movies[index] });

    } catch (error) {
        console.error("Erreur lors de la modif :", error);
        res.status(500).json({ message: " problème serveur" });
    }
};

// Suprression d'un film 

export const deleteMovies = (req, res) => {
    const id = parseInt(req.params.id);
    
    // Correction : Utilisation du singulier 'product' pour éviter la collision avec le tableau 'products'
    const movie = movies.find(p => p.id === id);

    if (!movie) {
        return res.status(404).json({ message: "Filmnon trouvé" });
    }

    const index = movies.indexOf(movie);
    // Correction : syntaxe de splice
    movies.splice(index, 1);
    
    res.status(200).json({ message: "PFilm supprimé avec succès" });
};


// Recherche par titre / genre
export const searchParGenreOuTitre = (req, res) => {

    const search = (req.query.titre || "").toLowerCase();

    const resultats = movies.filter(film =>
        film.title.toLowerCase().includes(search) ||
        film.genres.some(g => g.toLowerCase().includes(search))
    );

    res.json(resultats);
};