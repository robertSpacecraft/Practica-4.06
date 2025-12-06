import React, { useState } from "react";

function JugandoEuromillon() {
    const [apuestas, setApuestas] = useState([]);

    const generarNumeros = () => {
        const numeros = [];

        for (let i = 0; i < 5; i++) {
            const aleatorio = Math.floor(Math.random() * 50) + 1;
            if (!numeros.includes(aleatorio)) {
                numeros.push(aleatorio);
            }
        }

        return numeros;
    };

    const generarEstrellas = () => {
        const estrellas = [];
        for (let i = 0; i < 2; i++) {
            const aleatorio = Math.floor(Math.random() * 12) + 1;
            if (!estrellas.includes(aleatorio)) {
                estrellas.push(aleatorio);
            }
        }
        return estrellas;
    };

    const generarApuesta = () => {
        const apuesta = {
            numeros: generarNumeros(),
            estrellas: generarEstrellas(),
        };

        const numerosPremiados = [5, 45, 21, 34, 27];
        const estrellasPremiadas = [6, 12];

        const numAciertos = apuesta.numeros.filter(n => numerosPremiados.includes(n)).length;
        const estrellaAciertos = apuesta.estrellas.filter(e => estrellasPremiadas.includes(e)).length;

        apuesta.aciertosNumeros = numAciertos;
        apuesta.aciertosEstrellas = estrellaAciertos;

        apuesta.premiado = numAciertos >= 2 && estrellaAciertos >= 1;

        setApuestas([...apuestas, apuesta]);
    };

    const ultimaApuesta = apuestas[apuestas.length - 1];

    return (
        <div className="apuestas-container">
            <h2><strong>Cupón premiado: </strong>5 - 45 - 21 - 34 - 27 | 6 - 12</h2>
            <button onClick={generarApuesta} className="boton-generar">
                Generar Apuesta
            </button>

            <div className="mostrar-apuesta">
                {!ultimaApuesta && (
                    <p className="apuesta-generada">
                        Aún no has generado ninguna apuesta.
                    </p>
                )}

                {ultimaApuesta && (
                    <p className="apuesta-generada">
                        <strong>Apuesta: </strong>
                        {ultimaApuesta.numeros.join(" - ")} {" | "}
                        Estrellas: {ultimaApuesta.estrellas.join(" - ")}
                    </p>
                )}
            </div>

            {ultimaApuesta && (
                <div className="apuesta-resultado">
                    <p>
                        <strong>Número de aciertos: </strong>
                        {ultimaApuesta.aciertosNumeros} números
                    </p>
                    <p>
                        <strong>Número de estrellas: </strong>
                        {ultimaApuesta.aciertosEstrellas} Estrellas
                    </p>
                    <p>
                        <strong>Premiado: </strong>
                        {ultimaApuesta.premiado ? "Sí" : "No"}
                    </p>
                </div>
            )}
        </div>
    );
}

export default JugandoEuromillon;