import express from 'express';
import movies from './data/film.js';
import { parse } from 'dotenv';
import moviesRoute from './routes/moviesRoute.js';


const app = express();
app.use(express.json());
app.use(express.urlencoded({extended :true}));




app.get('/',(req,res,err)=>{
    if(err){
        console.error(err);
        res.status(500).send(`Èrror serveur`);
        return;
    }
    req.status(200).json({message: `Bienvenue sur son api`});
});

app.use('/api/movies',moviesRoute);

export default app;