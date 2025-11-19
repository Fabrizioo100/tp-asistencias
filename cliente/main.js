function pedircursos(){
fetch('http://localhost:3000/cursos')
  .then(res => res.json())
  .then(data => { //Cuando llegue la data voy hacer lo siguiente
    let select = document.querySelector("#anio") // Creo una variable que llama al select por su id que es curso
    data.forEach(item => { //Por cada item de data, o sea por cada fila, voy hacer lo siguiente
      let option = document.createElement("option") //Creo una variable que crea la casilla del select
      let texto = item.anio //Creo la variable que contiene lo que contiene el valor de la propiedad de la fila del objeto
      option.value = texto  
      option.textContent = texto //Al texto del option le agrego el curso numero 4
      select.appendChild(option) //Agrego el hijo option al padre select en el html
    })
    return data
    })

  .then(data =>{
    
    let selectDivision = document.querySelector("#division")
    data.forEach(fila => {
      let option2 = document.createElement("option")
      let textoDivision = fila.division
      option2.textContent = textoDivision
      option2.value = textoDivision
      selectDivision.appendChild(option2)
    })
    })
  } 
pedircursos()



/*
Tengo que hacer que la tabla se rellene con los alumnos que esten en el año y curso que se selecciono en los select.
Para eso se me ocurre crear una query con el text content del select del año y del curso
para despues pedir el id del
*/

function pedirAlumnosDelFront(){
  let anio = document.querySelector("#anio").value
    
  let division = document.querySelector("#division").value

  console.log(anio)
  console.log(division)
  
  let url = `http://localhost:3000/llenarTabla?anio=${anio}&division=${division}`

  fetch(url)
  .then(res => res.json())
  .then(data => {
    console.log(data)
    return data
    })
  .then(data => {
    let trId = document.createElement("tr")
    let trNombres = document.createElement("tr")
    let trApellidos = document.createElement("tr")

    data.forEach(element => {
      let creartdId = document.createElement("td")
      creartdId.id = "TdId"

      let creartdNombres = document.createElement("td")
      creartdNombres.id = "TdNombres"

      let creartdApellidos = document.createElement("td")
      creartdApellidos.id = "TdApellidos"

      let textTdId = element.id
      let textTdNombres = element.nombres
      let textTdApellidos = element.apellidos

      console.log(textTdId)
      console.log(textTdNombres)
      console.log(textTdApellidos)

      creartdId.textContent = textTdId
      creartdNombres.textContent = textTdNombres
      creartdApellidos.textContent = textTdApellidos
      
      let tabla = document.getElementById("tabla")

      trId.appendChild(creartdId)
      trNombres.appendChild(creartdNombres)
      trApellidos.appendChild(creartdApellidos)

      tabla.appendChild(trId)
      tabla.appendChild(trNombres)
      tabla.appendChild(trApellidos)
    });
  })
    
  }
let btnCargarCurso = document.querySelector("#btnCargarCurso")
btnCargarCurso.addEventListener("click", pedirAlumnosDelFront)

/*
Ahora que tengo todo el JSON con cada fila de mi query, quiero meter a cada elemento de cada fila en la tabla.
Para eso, deberia ponerme a buscar como hacer que por cda fila, extraiga cada elemento del objeto y que ponga cada valor de las keys en la tabla.
Podria hacerlo dependiendo de si el texto de la key, coincide con el texto de la tabla
*/ 



