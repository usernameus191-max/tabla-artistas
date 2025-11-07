import { Router } from "express";
import { 
  nuevoContacto,
  mostrarContactos,
  buscarPorId, 
  editarContacto, 
  borrarContacto,
  buscarContacto 
} from "../bd/ContactoBD.js";      

const router = Router();
const artistas = ["Bethoven", "Van Gogh", "Mozart", "Picasso"]; // Corregidos nombres de artistas

// Ruta principal -> renderiza home.ejs con artistas
router.get("/", (req, res) => {
  res.render("home", { artistas });
});

// Ruta /info -> muestra información
router.get("/info", (req, res) => {
  res.render("informacion");
});

// Ruta /contactanos -> muestra formulario de contacto
router.get("/contactanos", (req, res) => {
  res.render("contactanos");
});

// Procesa el formulario de contacto
router.post("/contactanos", async (req, res) => {
  try {
    const { nombre, edad } = req.body;
    console.log(`Nombre: ${nombre} Edad: ${edad}`);
    await nuevoContacto(req.body);
    res.render("Respuesta", { nombre, edad });
  } catch (error) {
    console.error("Error al procesar contacto:", error);
    res.status(500).send("Error al procesar el contacto");
  }
});

// Muestra todos los contactos
router.get("/mostrarContactos", async (req, res) => {
  try {
    const contactosBD = await mostrarContactos();
    //console.log(contactosBD);
    
    res.render("mostrarContactos", { contactosBD });
  } catch (error) {
    console.error("Error al mostrar contactos:", error);
    res.status(500).send("Error al obtener contactos");
  }
});

// Muestra formulario de edición
router.get("/editar/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const contactoBD = await buscarPorId(id);
    res.render("editarContacto", { contactoBD });
  } catch (error) {
    console.error("Error al obtener contacto para editar:", error);
    res.status(500).send("Error al obtener contacto");
  }
});

// Procesa la edición del contacto
router.post("/editarContacto", async (req, res) => {
  try {
    const respuestaMongo = await editarContacto(req.body);
    console.log("Contacto editado:", respuestaMongo);
    res.redirect("/mostrarContactos");
  } catch (error) {
    console.error("Error al editar contacto:", error);
    res.status(500).send("Error al editar contacto");
  }
});

// Borra un contacto
router.get("/borrar/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await borrarContacto(id);
    res.redirect("/mostrarContactos");
  } catch (error) {
    console.error("Error al borrar contacto:", error);
    res.status(500).send("Error al borrar contacto");
  }
});

// Busca contactos por nombre
router.post("/buscarContacto", async (req, res) => {
  try {
    const { nombre } = req.body;
    const contactosBD = await buscarContacto(nombre);
    res.render("mostrarContactos", { contactosBD });
  } catch (error) {
    console.error("Error al buscar contacto:", error);
    res.status(500).send("Error al buscar contacto");
  }
});

export default router;