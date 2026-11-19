/*
Usa la cadena «<strong>Oferta</strong>». 
Asígnala al primer div con textContent y al 
segundo con innerHTML. Compara su apariencia y sus hijos.
*/ 
const DOM_SALIDA_TXT=document.querySelector("#salida-texto");
const DOM_SALIDA_HTML=document.querySelector("#salida-html");

let miVariableStr="<strong>Oferta</strong>";

DOM_SALIDA_TXT.textContent=miVariableStr;
DOM_SALIDA_HTML.innerHTML =miVariableStr;

/*
Guarda una referencia al enlace de #mensaje. 
Después sustituye el contenido del párrafo con textContent y 
comprueba qué ocurre con el enlace.
*/



/*
Comprobación: explica qué conserva la 
variable del enlace y por qué ya no aparece dentro del párrafo
*/