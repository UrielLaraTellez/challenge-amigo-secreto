## 🎁 Sorteo de Amigo Secreto

Este es un proyecto simple para realizar sorteos de "Amigo Secreto". Permite a los usuarios agregar una lista de nombres y luego seleccionar un ganador de forma aleatoria con solo un clic. El objetivo principal es fortalecer la lógica de programación utilizando JavaScript, HTML y CSS.

## 📂 Estructura del Proyecto

El proyecto consta de los siguientes archivos principales:

index.html: Define la estructura y el contenido de la página web.

app.js: Contiene la lógica principal en JavaScript para gestionar la lista de amigos y el sorteo.

style.css: Proporciona los estilos visuales para la interfaz de usuario.

assets/: Carpeta que contiene las imágenes utilizadas en el proyecto.

## 💻 index.html

El archivo HTML es la base de la aplicación.

Header: Un encabezado con un título principal y una imagen representativa.

Input Section: Una sección que contiene el campo de texto () donde se ingresan los nombres y el botón () para agregarlos.

Lista de Amigos: Una lista desordenada (

) con el id="listaAmigos" que se usa para mostrar los nombres que se han agregado.
Resultado: Un contenedor (

) con el id="resultado" que muestra el nombre del ganador del sorteo.
Botón de Sorteo: Un botón (

) con el onclick="sortearAmigo()" que inicia la función de sorteo.
Script: La etiqueta <script src="app.js" defer></script> enlaza el archivo de JavaScript y lo carga de manera diferida para garantizar que el HTML se renderice primero.

## 🧠 app.js

El archivo de JavaScript contiene toda la lógica de la aplicación.

amigos: Un arreglo ([]) que almacena todos los nombres ingresados por el usuario.

amigosSorteados: Un arreglo que almacena todos los nombres que ya han sido sorteados.

agregarAmigo():

Checa en caso de que nombre ingresado por el usuario no sea vacio y que no este agregado ya, se agrega a la lista amigos en caso contrario de las dos condiciones anteriores y se muestra en el HTML

limpiarCaja():

Borra el contenido del campo de texto de entrada para que el usuario pueda escribir un nuevo nombre.

mostrarLista():

Actualiza la lista en la interfaz de usuario.

Recorre el arreglo listaDeAmigos y crea un elemento de lista para cada nombre, agregándolo al HTML.

sortearAmigo():

Verifica que la lista de amigos sea mayor o igual a 2 para hacer el sorteo y regresa una alerta en caso contrario

verificarAmigoSorteado():

Verifica que el numero de amigos sorteados sea igual al numero de amigos en la lista, si es igual quiere decir que todos los amigos fueron sorteados. Caso contrario obtiene el nombre sorteado y verifica que no haya sido sorteado ya, si asi es obtiene otro nuevo.

## 🚀 Instrucciones de uso

1. Abre el archivo `index.html` en un navegador.
2. Escribe los nombres de los participantes uno a uno y presiona el botón "Añadir".
3. Revisa la lista. Puedes eliminar cualquier nombre si es necesario.
4. Haz clic en el botón "Sortear amigo" para realizar el sorteo y obtener el nombre de la persona sorteada.
5. Haga click de nuevo en "Sortear amigo" para obtener el siguiente nombre sorteado. Puede dar click al boton para sortear hasta que todos los nombres de la lista hayan sido sorteados.
6. Para reiniciar vuelva a cargar la pagina. 


![Funcionamiento_Challenge](https://github.com/user-attachments/assets/7a3a5948-667e-442f-8a44-911140e2bd82)
![Funcionamiento_Challenge_2](https://github.com/user-attachments/assets/8df81583-3dbb-4997-a419-b9916d01edce)
![Funcionamiento_Challenge_3](https://github.com/user-attachments/assets/51c62592-ce38-4723-955a-774e661742a9)
![Funcionamiento_Challenge_4](https://github.com/user-attachments/assets/41868d3d-c758-4a41-bc1a-08fb12b3ece6)
![Funcionamiento_Challenge_5](https://github.com/user-attachments/assets/cfafa317-bfb5-4798-98d2-6cccfd19244b)
