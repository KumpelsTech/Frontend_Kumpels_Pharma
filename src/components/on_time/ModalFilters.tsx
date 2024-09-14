// ModalFilters.js
import React from 'react';
import { Dialog } from 'primereact/dialog';



const ModalFilters: React.FC<ModalFiltersProps> = ({ visible, onHide }) => {
  return (
    <div className="card flex justify-content-center">
      <Dialog
        header="Filtros"
        visible={visible}
        style={{ width: '70vw' }}
        onHide={onHide}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px' }}>
          {/* Primera Columna */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="filtros" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div id="statusVoid" style={{ backgroundColor: '#000C83', color: 'white', borderRadius: '20px', width: '175px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '5px' }}>
                <p style={{ margin: 0 }}>Linea 1</p>
              </div>
              <div id="statusVoid" style={{ backgroundColor: '#000C83', color: 'white', borderRadius: '20px', width: '175px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '5px' }}>
                <p style={{ margin: 0 }}>Linea 2</p>
              </div>
              <div id="statusVoid" style={{ backgroundColor: '#000C83', color: 'white', borderRadius: '20px', width: '175px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '5px' }}>
                <p style={{ margin: 0 }}>Linea 3</p>
              </div>
              <div id="statusVoid" style={{ backgroundColor: '#000C83', color: 'white', borderRadius: '20px', width: '175px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '5px' }}>
                <p style={{ margin: 0 }}>Linea 4</p>
              </div>
              <div id="statusVoid" style={{ backgroundColor: '#000C83', color: 'white', borderRadius: '20px', width: '175px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '5px' }}>
                <p style={{ margin: 0 }}>Linea 5</p>
              </div>
            </div>
          </div>

          {/* Segunda Columna */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            <h3 style={{ color: '#000C83' }}>Servicio</h3>
            <p>Cardio pediatra</p>
            <p>Adultos 2</p>
            <p>Pediatria 3</p>
            <p>Adultos 3</p>
            <p>Adultos 4</p>
            <p>Reinaldo Cabrera 3</p>
            <p>Reinaldo Cabrera 4</p>
          </div>

          {/* Tercera Columna */}
          <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', flex: 1 }}>
              <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', flex: 1 }}>
                {[...Array(4)].map((_, colIndex) => (
                  <div key={colIndex} style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                    {[...Array(7)].map((_, rowIndex) => (
                      <div
                        key={rowIndex}
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          border: '1px solid #ccc',
                          padding: '10px',
                          boxSizing: 'border-box',
                          height: '50px',
                          width: '100%',
                        }}
                      >
                        <span>Col {colIndex + 1} Fila {rowIndex + 1}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default ModalFilters;
