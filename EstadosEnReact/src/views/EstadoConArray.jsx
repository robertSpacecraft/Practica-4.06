import React, { useState } from "react";

function EstadoConArray(){
    const [numeros, setNumeros] = useState([]);

    const generarAleatorio = () => {
        const aleatorio = Math.floor(Math.random() * 100) +1;
        if (!numeros.includes(aleatorio)){
        setNumeros([...numeros, aleatorio]);
        }
    };

    const eliminarNumeros = () => {
        setNumeros([]);
    };


    return (
        <div className="lista-numeros">
            <div className="botones">
                <button className="boton" onClick={generarAleatorio}>Generar</button>
                <button className="boton" onClick={eliminarNumeros}>Eliminar</button>
            </div>
            {/*Parece que no es correcto meter una lista dentro de un p por lo que he cambiado el p por un div*/}
            <div className="div-lista-numeros">
                <ul className="lista-numeros">
                    {numeros.length === 0 && <li className="lista-vacia">No hay números</li>}
                    
                    {numeros.map((numero, index) => (
                        <li key={index}>{numero}</li>
                    ))}
                </ul>
            </div>

        </div>
    );

}

export default EstadoConArray;
