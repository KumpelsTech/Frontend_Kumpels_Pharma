import React, { useState, useEffect, useContext, useMemo } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import AccordionOptions from '../../../components/pharma/AccordionOptions';
import Navigate from '../../../components/Navigate';
import { CodeBody } from '../../../interfaces/pharma/componentsInterface';
import { DetailsPatientI, tabLabels, tabPaths } from '../../../interfaces/patientsInterface';
import { useFetch } from '../../../hooks/useFetch';
import Skeleton from '@mui/material/Skeleton';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
import AuthContext from '../../../hooks/auth/authContextProvider';
import { AssignPatients } from './AssignPatients';
import { AutoAssignPatients } from './AutoAssignPatient';



/**
 * Componente para mostrar los detalles del paciente incluyendo información médica, diagnósticos y alergias. Así mismo, para
 * traer la información se hace un llamando al enpoint patients/details-patients.
 * @component
 * @returns {JSX.Element} El componente Medications.
*/
const DetailsPatient = (): JSX.Element => {
    const { fetchData, loading } = useFetch<CodeBody, DetailsPatientI>();
    const [activeTab, setActiveTab] = useState<number>(0);
    const [loadingData, setLoadingData] = useState<boolean>(false);
    const [userData, setUserData] = useState<DetailsPatientI | undefined>();
    const navigate = useNavigate();
    const location = useLocation();
    const { userId } = useUserContext();
    const { authState } = useContext(AuthContext);

    useEffect(() => {
        const uuid = userId;

        if (uuid) {
            const fetchDataF = async () => {
                const resp = await fetchData('patients/details-patients', 'POST', undefined, { uuid });
                if (resp) {
                    setUserData(resp);
                    setLoadingData(true);
                    sessionStorage.setItem('codeEp', uuid);
                }
            };
            fetchDataF();
        } else {
            navigate('/');
        }
    }, [userId]);


    useEffect(() => {

        // Se redirecciona por defecto a medicamentos
        if (location.pathname === '/details-patient') {
            navigate('medicines');
            setActiveTab(0);
        } else {
            const currentTab = tabPaths.indexOf(location.pathname.split('/').pop() || '');
            if (currentTab !== -1) {
                setActiveTab(currentTab);
            }
        }

    }, [location.pathname, navigate]);

    console.log("Valor exacto de alerts:", userData?.alerts);
    console.log("Tipo de dato de alerts:", typeof userData?.alerts);
    console.log("Resultado del parseInt:", parseInt(userData?.alerts as string));

    /**
     * Maneja el cambio de pestaña.
     * @param newValue Nuevo valor de índice para la pestaña activa
     */
    const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
        navigate(tabPaths[newValue]);
    };

    /**
     * Información del paciente memoizada para renderizar.
     */
    const patientInfo = useMemo(() => (
        <>
            <div className='contain-column'>
                <p>Identificación</p>
                {userData?.identificationFormat || <span>Sin datos</span>}
            </div>
            <br />
            <div className='contain-column'>
                <p>Médico responsable</p>
                {userData?.data.medical_service.episode_of_cares[0].name_doctor || <span>Sin datos</span>}
            </div>
            <br />
            <div className='contain-column'>
                <p>Farmacéutico a cargo</p>
                <div>
                    {authState.role?.includes('SuperUser') ? (
                        userData ? (
                            <AssignPatients codeService={userData.epId} />
                        ) : (
                            <div style={{ fontSize: '0.8rem', color: '#f28482', textAlign: 'center' }}>Sin servicio médico disponible</div>
                        )
                    ) : (
                        userData?.epId ? (
                            <AutoAssignPatients codeService={userData.epId} />
                        ) : (
                            <div style={{ fontSize: '0.8rem', color: '#f28482', textAlign: 'center' }}>Sin servicio médico disponible</div>
                        )
                    )}
                </div>
            </div>
            <br />
            <div className='contain-row'>
                <div>
                    <p>Especialidad</p>
                    {userData?.data?.medical_service.episode_of_cares[0].specialty.name || <span>Sin datos</span>}
                </div>
                <div>
                    <p>Cama</p>
                    {userData?.data.medical_service.episode_of_cares[0].bed || <span>Sin datos</span>}
                </div>
            </div>
            <br />
            <div className='contain-row'>
                <div>
                    <p>Fecha de nacimiento</p>
                    {userData?.birthDateFormatted || <span>Sin datos</span>}
                </div>
                <div>
                    <p>Edad</p>
                    {userData?.age || <span>Sin datos</span>}
                </div>
                <div>
                    <p>Sexo</p>
                    {userData?.sex || <span>Sin datos</span>}
                </div>
            </div>
            <br />
            <div className='contain-row'>
                <div>
                    <p>Fecha de ingreso</p>
                    {userData?.data.period_start_format || <span>Sin datos</span>}
                </div>
                <div>
                    <p>Fecha de salida</p>
                    {userData?.data.period_end_format || <span>Sin datos</span>}
                </div>
            </div>
            <br />
        </>
    ), [userData, authState.role]);


    /**
     * Maneja el color del de acuerdo al número de alertas.
     * @param numAlerts número de alertas
     */
    const getContentBasedOnColor = (numAlerts: number) => {
        let content = '';
        let background;
        let color;

        if (numAlerts >= 10) {
            content = 'Muy alto';
            background = '#E13939';
            color = '#FFF';
        } else if (numAlerts >= 1 && numAlerts <= 9) {
            content = 'Medio';
            background = '#FFC728';
            color = '#FFF';
        } else {
            content = 'Sin riesgo';
            background = '#48C140';
            color = '#FFF';
        }

        return <div className='alert__card' style={{ background, color }}>{content}</div>;
    };


    /**
     * Renderiza los detalles del paciente incluyendo el encabezado, información del paciente y navegación de pestañas.
     */
    return (
        <div className='wrapper__info__patient'>
            <section className='section__header'>
                {!loading && loadingData ? (
                    <div>
                        <h4 style={{ zIndex: '3', color: '#333' }}>{userData?.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <span style={{ zIndex: '3', color: '#333' }}>
                                Episodio: <strong>{userData?.data?.medical_service?.episode_of_cares?.[0]?.code_episode}</strong>
                            </span>
                            {getContentBasedOnColor(userData?.alerts ? parseInt(userData.alerts) : 0)}
                        </div>
                    </div>
                ) : (
                    <div style={{ width: '100%' }}>
                        <Skeleton width='100%' />
                        <Skeleton width='100%' />
                        <Skeleton width='100%' />
                    </div>
                )}
            </section>

            <section className='section__info__patient'>
                <div className='title'>
                    <span>Información del paciente</span>
                </div>
                <AccordionOptions
                    title={<><i className="fa-solid fa-hospital-user icon"></i> Datos del paciente</>}
                    content={
                        loading ? (
                            <>
                                <Skeleton width="100%" height={30} />
                                <br />
                                <Skeleton width="100%" height={30} />
                                <br />
                                <Skeleton width="100%" height={30} />
                                <br />
                                <div className='contain-row'>
                                    <Skeleton width="45%" height={30} />
                                    <Skeleton width="45%" height={30} />
                                </div>
                                <br />
                                <div className='contain-row'>
                                    <Skeleton width="30%" height={30} />
                                    <Skeleton width="30%" height={30} />
                                    <Skeleton width="30%" height={30} />
                                </div>
                                <br />
                                <div className='contain-row'>
                                    <Skeleton width="45%" height={30} />
                                    <Skeleton width="45%" height={30} />
                                </div>
                                <br />
                            </>
                        ) : (
                            patientInfo
                        )
                    }
                />
                <AccordionOptions
                    title={<><i className="fa-solid fa-file-medical icon"></i> Diagnóstico principal</>}
                    content={
                        loading ? <Skeleton width="100%" height={30} /> :
                            <div className='column-container'>
                                {userData?.diagnosis && userData.diagnosis
                                    .filter(item => item.rank_report === 'PRIMARY')
                                    .map((item, index) => (
                                        <div key={index} className='contain-diagnostic'>
                                            <div className='content-diagnostic'>
                                                <span>{item.diagnosis_code.code}</span>
                                            </div>
                                            <div className='description'>
                                                <p>{item.diagnosis_code.translations}</p>
                                                <small className="status-badge">{item.observations}</small>
                                            </div>
                                            <p>
                                                {item.date_report
                                                    ? `${new Date(item.date_report).getUTCDate()}/${new Date(item.date_report).getUTCMonth() + 1}/${new Date(item.date_report).getUTCFullYear()}`
                                                    : 'Sin fecha'}
                                            </p>
                                        </div>
                                    ))}
                            </div>
                    }
                />

                <AccordionOptions
                    title={<><i className="fa-solid fa-file-waveform icon"></i> Diagnóstico secundario</>}
                    content={
                        loading ? <Skeleton width="100%" height={30} /> :
                            <div className='column-container'>
                                {userData?.diagnosis && userData.diagnosis
                                    .filter(item => item.rank_report === 'SECONDARY')
                                    .map((item, index) => (
                                        <div key={index} className='contain-diagnostic'>
                                            <div className='content-diagnostic'>
                                                <span>{item.diagnosis_code.code}</span>
                                            </div>
                                            <div className='description'>
                                                <p>{item.diagnosis_code.translations}</p>

                                                <small className="status-badge">{item.observations}</small>
                                            </div>
                                            <p>
                                                {item.date_report
                                                    ? `${new Date(item.date_report).getUTCDate()}/${new Date(item.date_report).getUTCMonth() + 1}/${new Date(item.date_report).getUTCFullYear()}`
                                                    : 'Sin fecha'}
                                            </p>
                                        </div>
                                    ))}
                            </div>
                    }
                />

                <AccordionOptions
                    title={<><i className="fa-solid fa-droplet-slash icon"></i> Alergias</>}
                    content={
                        loading ? <Skeleton width="100%" height={30} /> :
                            <>
                                {userData?.allergies && userData.allergies.map((item, index) => (
                                    <div key={index} className='contain-diagnostic'>
                                        <div className='content-diagnostic'>
                                            <span>{item.code}</span>
                                        </div>
                                        <div className='description'>
                                            <p>{item.atc_medications.translations ? item.atc_medications.translations : item.observation}</p>
                                        </div>
                                    </div>
                                ))}
                            </>
                    }
                />
            </section>

            <section className='section__content__patient'>
                <section className='section__navigate'>
                    <Navigate value={activeTab} handleChange={handleTabChange} />
                </section>
                <div className='title'>
                    {tabLabels[activeTab]}
                </div>
                <div>
                    <Outlet />
                </div>
            </section>
        </div>
    );
}

export default DetailsPatient;
