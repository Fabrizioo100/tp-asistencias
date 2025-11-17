/*
async function llamarApi(ruta){
  try { //intentar
    let res = await fetch('http://localhost:3000/'+ruta);
    if(!res.ok) console.log("Algo anduvo mal dentro de la api o mandaste mal la solicitud con el fetch"+ response);
    let data = res.json()
    return data;
  } catch (err) { // si sale mal hace esto
    console.error(err);
    return null
  }
}
async function main(){
  let alumnos = await llamarApi("alumnos");
  let materias = await llamarApi("materias");
  let cursos = await llamarApi("cursos");
  console.log(alumnos);
  console.log(materias)
  console.log(cursos)
}
main();

fetch('http://localhost:3000/alumnos')
  .then(res => res.json())
  .then(data => console.log(data))
*/
let selectCurso = document.querySelector("#curso")

function pedircursos(){
fetch('http://localhost:3000/cursos')
  .then(res => res.json())
  .then(data => console.log(data))
  
  .then(data => {
    const soloCursos = data.map(c => c.curso) 
    console.log(soloCursos)
    });
    
  }
    


pedircursos()

