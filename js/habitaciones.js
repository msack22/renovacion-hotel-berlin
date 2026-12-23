// "Consultar esta habitación" deja elegida esa habitación en el formulario de consulta.
document.querySelectorAll("[data-habitacion]").forEach(function (a) {
  a.addEventListener("click", function () {
    var select = document.getElementById("habitacion");
    if (select) select.value = a.getAttribute("data-habitacion");
  });
});
