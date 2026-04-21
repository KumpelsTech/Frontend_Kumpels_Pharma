import { useState } from 'react';
import Errores1 from '/assets/Errores1.svg';
import Errores2 from '/assets/Errores2.svg';
import Errores3 from '/assets/Errores3.svg';
import Intervenciones1 from '/assets/intervenciones1.svg';
import Intervenciones2 from '/assets/intervenciones2.svg';
import Intervenciones3 from '/assets/intervenciones3.svg';
import Vector from '/assets/Vector.svg'; // Importa tu vector personalizado

const Settings = () => {
    const [selectedOption, setSelectedOption] = useState< 'intervenciones'| 'errores' >('intervenciones');

    const handleOptionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedOption(event.target.value as 'intervenciones' |  'errores');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', color: "#313132" }}>
            <div style={{ marginBottom:"5px" }}>
                <select
                    value={selectedOption}
                    onChange={handleOptionChange}
                    style={{
                        padding: '10px',
                        paddingRight: '40px', 
                        fontSize: '1.2rem',
                        borderRadius: '5px',
                        border: 'none', 
                        outline: 'none', 
                        boxShadow: 'none',
                        appearance: 'none', 
                        background: `url(${Vector}) no-repeat right 10px center`, 
                        backgroundColor: 'white',
                        backgroundSize: '15px',
                        cursor: 'pointer',
                        width: '200px',
                        textAlign: 'center',
                    }}
                >
                    <option value="intervenciones">Intervenciones </option>
                    <option value="errores">Errores </option>
                </select>
            </div>


            {selectedOption === 'intervenciones' && (
                <div>
                    <img src={Intervenciones1} alt="grafica intervenciones 1" style={{ marginBottom: '10px' }} />
                    <img src={Intervenciones2} alt="grafica intervenciones 2" style={{ marginBottom: '10px' }} />
                    <img src={Intervenciones3} alt="grafica intervenciones 3" style={{ marginBottom: '10px' }} />
                </div>
               )}
            {selectedOption === 'errores' && (
                 <div>
                 <img src={Errores1} alt="grafica errores 1" style={{ marginBottom: '10px' }} />
                 <img src={Errores2} alt="grafica errores 2" style={{ marginBottom: '10px' }} />
                 <img src={Errores3} alt="grafica errores 3" style={{ marginBottom: '10px' }} />
             </div>
         )}

        </div>
    );
};

export default Settings;
