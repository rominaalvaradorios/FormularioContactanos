import express from "express"
import ejs from "ejs"
import rutas from "./rutas/rutas.js"

const app = express();
app.set("view engine", "ejs") 
app.use("/", rutas);

const PORT = process.env.PORT  || 3000 //process.env.PORT se queda igual siempre
app.listen(3000, function(){
	console.log("Servidor en http://localhost:" + PORT)
});