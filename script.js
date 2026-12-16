function mostrarActividad(asignatura) {

            const resultado =
                document.getElementById("resultadoActividad");

            resultado.style.display = "block";

            if (asignatura === "lengua") {

                resultado.innerHTML = `
                    <h3>📖 Actividad de Lengua y Literatura</h3>

                    <p>
                        Lee un cuento de tu elección y realiza un resumen
                        identificando los personajes, el lugar y los
                        acontecimientos principales.
                    </p>
                `;

            }

            else if (asignatura === "ciencias") {

                resultado.innerHTML = `
                    <h3>🔬 Actividad de Ciencias</h3>

                    <p>
                        Investiga un tema científico y prepara una pequeña
                        exposición explicando sus características,
                        importancia y ejemplos.
                    </p>
                `;

            }

            else if (asignatura === "matematicas") {

                resultado.innerHTML = `
                    <h3>➗ Actividad de Matemáticas</h3>

                    <p>
                        Resuelve ejercicios de cálculo y problemas de lógica
                        para fortalecer tu razonamiento matemático.
                    </p>
                `;

            }

            resultado.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
