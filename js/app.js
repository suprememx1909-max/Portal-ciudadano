function enviar(){
let numero="SOL-"+Math.floor(Math.random()*100000)
alert("Solicitud registrada\nNumero: "+numero)
generarPDF(numero)
}
function consultar(){
let numero=document.getElementById("numero").value
document.getElementById("resultado").innerHTML="Estado: Pendiente <br> Numero: "+numero
}
function generarPDF(numero){
const { jsPDF } = window.jspdf
let doc=new jsPDF()
doc.text("Comprobante de Solicitud",20,20)
doc.text("Numero: "+numero,20,40)
doc.save("solicitud.pdf")
}
