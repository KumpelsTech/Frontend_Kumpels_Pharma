import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import AccordionOptions from '../../components/AccordionOptions';
import Navigate from '../../components/Navigate';
import '../../styles/css/infoPatient.css';
import 'primeicons/primeicons.css';
import { CodeBody } from '../../interfaces/componentsInterface';
import { PatientDetails } from '../../interfaces/patientsInterface';
import { useFetch } from '../../hooks/useFetch';

const tabLabels = [
    "Medicamentos",
    "Paraclínicos",
    "Alertas",
    "Intervenciones",
    "Historial"
];

const tabPaths = [
    "medicines",
    "paraclinical",
    "alertas",
    "intervenciones",
    "historial"
];

const getContentBasedOnColor = (numAlerts: number) => {
    let content = '';
    let background;
    let border;

    if (numAlerts > 10) {
        content = 'Muy alto';
        background = '#FCAEAE';
        border = '3px solid #FF8989';
    } else if (numAlerts >= 1 && numAlerts <= 9) {
        content = 'Medio';
        background = '#FFEE93';
        border = '3px solid #F5D782';
    } else {
        content = 'Sin riesgo';
        background = '#C6EBC5';
        border = '3px solid #A1C398'
    }

    return <div className='alert__card' style={{ background, border }}>{content}</div>;
};

const DetailsPatient = () => {

    const { fetchData, loading } = useFetch<CodeBody, PatientDetails>();

    const [activeTab, setActiveTab] = useState(0);

    const [userData, setUserData] = useState<PatientDetails>();

    const navigate = useNavigate();

    const location = useLocation();

    useEffect(() => {
        if (location.pathname === '/details-patient') {
            navigate('medicines');
        } else {
            const currentTab = tabPaths.indexOf(location.pathname.split('/').pop() || '');
            if (currentTab !== -1) {
                setActiveTab(currentTab);
            }
        }

        const fetchDataF = async () => {
            const resp = await fetchData('patients/details-patients', 'POST', undefined, { uuid: '2043e95b-6af1-455b-9db0-4e69153f3f0c' });

            if (resp) {
                setUserData(resp);
            }
        };

        fetchDataF();

    }, [location.pathname, navigate, fetchData]);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
        navigate(tabPaths[newValue]);
    };

    return (
        <div className='wrapper__info__patient'>
            <section className='section__header'>
                <div>
                    <h4>{userData?.name}</h4>
                    <span>Episodio: <strong>{userData?.data?.episode}</strong></span>
                </div>

                {getContentBasedOnColor(userData?.alerts ? parseInt(userData.alerts) : 0)}

            </section>
            <section className='section__info__patient'>
                <div className='title'>
                    <span>Información del paciente</span>
                </div>
                <AccordionOptions
                    title={<><i className='pi pi-user-edit icon'></i> Datos del paciente</>}
                    content={
                        <>
                            <div>
                                <p>Identificación</p>
                                {userData?.identificationFormat}
                            </div>
                            <br />
                            <div>
                                <p>Médico responsable</p>
                                {userData?.data?.medical_services?.[0]?.name_doctor || <span>Sin datos</span>}
                            </div>
                            <br />
                            <div>
                                <p>Farmacéutico a cargo</p>
                                <span>sdad</span>
                            </div>
                            <br />
                            <div className='contain-row'>
                                <div>
                                    <p>Especialidad</p>
                                    {userData?.data?.medical_services?.[0]?.specialty?.name || <span>Sin datos</span>}
                                </div>
                                <div>
                                    <p>Cama</p>
                                    {userData?.data?.Bed || <span>Sin datos</span>}
                                </div>
                            </div>
                            <br />

                            <br />
                            <div className='contain-row'>
                                <div>
                                    <p>Fecha de nacimiento</p>
                                    {userData?.birth_date}
                                </div>
                                <div>
                                    <p>Edad</p>
                                    {userData?.age || <span>Sin datos</span>}
                                </div>
                                <div>
                                    <p>Sexo</p>
                                    {userData?.data?.sex || <span>Sin datos</span>}
                                </div>

                            </div>
                            <br />
                            <div className='contain-row'>
                                <div>
                                    <p>Fecha de ingreso</p>
                                    {userData?.date_of_entry || <span>Sin datos</span>}
                                </div>
                                <div>
                                    <p>Fecha de salida</p>
                                    {userData?.discharge_date || <span>Sin datos</span>}
                                </div>
                            </div>
                            <br />
                        </>
                    }
                />
                <AccordionOptions
                    title={<><i className='pi pi-calendar icon'></i> Diagnóstico principal</>}
                    content={
                        <>
                            {userData?.p_diagnostic && userData.p_diagnostic.map((item, index) => (
                                <div key={index} className='contain-diagnostic'>
                                    <div className='content-diagnostic'>
                                        <span>{item.code}</span>
                                    </div>
                                    <div className='description'>
                                        <p>{item.status}</p>
                                    </div>
                                </div>
                            ))}
                        </>
                    }
                />
                <AccordionOptions
                    title={<><i className='pi pi-book icon'></i> Diagnóstico secundario</>}
                    content={
                        <>
                            {userData?.s_diagnostic && userData.s_diagnostic.map((item, index) => (
                                <div key={index} className='contain-diagnostic'>
                                    <div className='content-diagnostic'>
                                        <span>{item.code}</span>
                                    </div>
                                    <div className='description'>
                                        <p>{item.status}</p>
                                    </div>
                                </div>
                            ))}
                        </>
                    }
                />
                <AccordionOptions
                    title={<><i className='pi pi-exclamation-triangle icon'></i> Alergias</>}
                    content={
                        <>
                            {userData?.allergies && userData.allergies.map((item, index) => (
                                <div key={index} className='contain-diagnostic'>
                                    <div className='content-diagnostic'>
                                        <span>{item.code}</span>
                                    </div>
                                    <div className='description'>
                                        <p>{item.description}</p>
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
                    <span>{tabLabels[activeTab]}</span>
                </div>
                <div>
                    <Outlet />
                </div>
            </section>
        </div>
    );
}

export default DetailsPatient;
