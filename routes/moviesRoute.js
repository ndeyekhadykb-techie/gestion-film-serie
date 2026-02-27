import { Router } from "express";
import { createMovies,getMovies, updateMovies ,deleteMovies, searchParGenreOuTitre} from '../controllers/moviesCtrl.js';
const router = Router();

router.get('/',getMovies);
router.post('/',createMovies);
router.put('/:id',updateMovies);
router.delete('/:id',deleteMovies);
router.get('/search',searchParGenreOuTitre);

export default router;