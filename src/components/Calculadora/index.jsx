import { useState } from 'react';
import styles from './Calculadora.module.css';

function Calculadora({ setImc }) {
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');

    const calculaImc = () => {
        if (peso && altura) {
            const alturaEmMetros = altura / 100;
            const imcCalculado =  peso / (alturaEmMetros * alturaEmMetros)  

            setImc(imcCalculado); 
        } else {
            setImc(null);
        }
    }

    return (
        <div className="calculadora">
            <div className="peso">
                <h2 className={styles.text}><i className={`me-2`}></i>Peso<b className={styles.undMedida}>(kg)</b>:</h2>
                <input className={`form-control mb-5 ${styles.placePeso}`} type="number" value={peso} onChange={e => setPeso(e.target.value)} placeholder='Ex: 57' />
            </div>
            <div className={styles.altura}>
                <h2 className={styles.text}><i className={`me-2 ${styles.iconText}`}></i>Altura<b className={styles.undMedida}>(cm)</b>:  </h2>

                <input type="number" className='form-control' value={altura} onChange={e => setAltura(e.target.value)} placeholder='Ex: 170' />
            </div>
            <div className={styles.calcular}>
                <button onClick={calculaImc} className={`btn btn-info mt-5 ${styles.btnCalcular}`}> <i className="me-2"></i>Calcular</button>
            </div>
        </div>
    )
}

export default Calculadora;