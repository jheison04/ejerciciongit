"//c�digo funcional que refleje su nombre notas para tres materias el promedio de las materias y si aprob� o no aprob� con nota minima 3.5"

function mostrarReporte(nombre, nota1, nota2, nota3){
const promedio = (nota1 + nota2 + nota3) / 3;
const aprobo = promedio >= 3.5;

console.log("==========Reporte de Notas=========");
console.log("Estudiante:"+ nombre);
console.log("nota1:" + nota1);
console.log("nota2:"+ nota2);
console.log("nota3:"+ nota3);

console.log("===================================");
console.log("Su promedio es:"+ promedio.toFixed(2));
console.log(aprobo?"si aprobo":"no aprobo");
}
mostrarReporte("Maximiliano", 2.5, 3.4, 4.8)
