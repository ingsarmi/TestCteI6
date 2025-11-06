window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script27 = function()
{
  // CÓDIGO DE CAPTURA

console.log(" Módulo de Integración Moodle (Método URL) ");
console.log("-------------------------------------------");
console.log("Iniciando captura de parámetros...");

var player = GetPlayer();

// Función para leer un parámetro específico de la URL
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(window.location.search);
    return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// 1. Leer directamente los parámetros que Moodle está enviando
var courseId = getUrlParameter('id_curso');
var userId = getUrlParameter('id_user');
var fullName = getUrlParameter('name');

console.log("Valores encontrados en la URL:");
console.log(" -> id_curso:", courseId || "No encontrado");
console.log(" -> id_user:", userId || "No encontrado");
console.log(" -> name:", fullName || "No encontrado");

// 2. Guardar los valores en las variables de Storyline
player.SetVar("id_curso_moodle", courseId);
player.SetVar("id_user_moodle", userId);
player.SetVar("nombre_usuario_moodle", fullName);

console.log("-------------------------------------------");
console.log(" Captura Finalizada. Valores guardados. ");
console.log("-------------------------------------------");
}

window.Script28 = function()
{
  // CÓDIGO PARA EL BOTÓN "IR A LA ETAPA 1"

var player = GetPlayer();

// 1. LEER LOS DATOS DEL ESTUDIANTE DESDE LAS VARIABLES DE STORYLINE
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// 2. VERIFICAR QUE TENGAMOS LOS DATOS
if (idCurso === "" || idUser === "") {
    console.warn("No se pudo navegar a la Etapa 1: IDs de Moodle no encontrados.");
    return; // Detiene la acción si no hay IDs
}

// 3. CONSTRUIR LA URL
var baseUrl = "https://virtual.ucundinamarca.edu.co/cursos/otros/cai_cti/contenido/recursos/etapa1/investiga/";

// El enlace de tu compañero espera: id_curso_moodle, id_user_moodle, y name
var urlDestino = baseUrl + "?id_curso_moodle=" + idCurso + "&id_user_moodle=" + idUser + "&name=" + userName;

// 4. ABRIR EL NUEVO CURSO EN EL MISMO IFRAME
window.open(urlDestino, "_self");
}

};
