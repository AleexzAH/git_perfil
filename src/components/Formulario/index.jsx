import { useState, useEffect } from 'react';

const Fomurlario = ( ) => {
let [materiaA, setMateriaA] = useState(0);
let [materiaB, setMateriaB] = useState(0);
let [materiaC, setMateriaC] = useState(0);
let [nome, setNome] = useState(' ');

useEffect(() => {

}, [nome]);

const alteraNome = (evento) => {
    setNome (estadoAnterior => {
        return evento.target.value;
    })
}


const renderizaResultado = () => {
    const soma = materiaA + materiaB + materiaC;
    const media = soma / 3;

    if (media >= 7){
        return (
            <p>Olá {nome}. Você foi aprovado!</p>
        )
    }else{
        return(
            <p> Olá {nome}. Você foi reprovado.</p>
        )
    }
}


    return (
        <form>
            <input type="text" placeholder='Seu nome:' onChange={alteraNome}/>
            <input type="number" placeholder="Nota da matéria A" onChange={evento => setMateriaA(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota da matéria B" onChange={evento => setMateriaB(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota da matéria C" onChange={evento => setMateriaC(parseInt(evento.target.value))}/>
            {renderizaResultado()}
        </form>
    )
}

export default Fomurlario;