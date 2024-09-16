import React, { useState, useEffect, useContext, useMemo } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { CodeBody } from '../../../interfaces/pharma/componentsInterface';
import { DetailsPatientI, tabLabelsOnTime, tabPathsOntime } from '../../../interfaces/patientsInterface';
import { useFetch } from '../../../hooks/useFetch';
import Skeleton from '@mui/material/Skeleton';
import { useUserContext } from '../../../hooks/contextProviderDetailsPatient';
import AuthContext from '../../../hooks/auth/authContextProvider';
import NavigateOnTime from '../../../components/NaviateOnTime';

/**
 * Componente para mostrar los detalles del paciente, incluyendo información médica, diagnósticos y alergias.
 * Se realiza un llamado al endpoint `patients/details-patients` para obtener la información del paciente.
 * @component
 * @returns {JSX.Element} El componente DetailsPatient.
 */
const DetailsPatient = (): JSX.Element => {
    const { fetchData, loading } = useFetch<CodeBody, DetailsPatientI>();
    const [activeTab, setActiveTab] = useState<number>(0);
    const [userData, setUserData] = useState<DetailsPatientI | undefined>();
    const navigate = useNavigate();
    const location = useLocation();
    const { userId } = useUserContext();
    const { authState } = useContext(AuthContext);

    useEffect(() => {
        if (userId) {
            const fetchDataF = async () => {
                const resp = await fetchData('patients/details-patients', 'POST', undefined, { uuid: userId });
                if (resp) {
                    setUserData(resp);
                    sessionStorage.setItem('codeEp', userId);
                }
            };
            fetchDataF();
        } else {
            navigate('/ontime/list-users');
        }
    }, [userId]);

    useEffect(() => {
        const currentPath = location.pathname.split('/ontime/details-patient/').pop() || '';
        const currentTab = tabPathsOntime.indexOf(currentPath);
        if (location.pathname === '/ontime/details-patient') {
            navigate('/ontime/details-patient/dispensation');
            setActiveTab(0);
        } else if (currentTab !== -1) {
            setActiveTab(currentTab);
        }
    }, [location.pathname, navigate]);

    const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
        navigate(`/ontime/details-patient/${tabPathsOntime[newValue]}`);
    };

    const patientInfo = useMemo(() => (
        <div className='section__content__patient__content'>
            <div className="contain-column">
                <p><strong>Médico responsable</strong></p>
                {loading ? <><Skeleton width="100%" /> <br /></> : userData?.data.medical_service.episode_of_cares[0].name_doctor || <span>Sin datos</span>}
            </div>
            <div className="contain-row">
                <div>
                    <p><strong>Fecha de nacimiento</strong></p>
                    {loading ? <><Skeleton width="100%" /> <br /></> : userData?.birthDateFormatted || <span>Sin datos</span>}
                </div>
                <div>
                    <p><strong>Edad</strong></p>
                    {loading ? <><Skeleton width="100%" /> <br /></> : userData?.age || <span>Sin datos</span>}
                </div>
                <div>
                    <p><strong>Sexo</strong></p>
                    {loading ? <><Skeleton width="100%" /> <br /></> : userData?.sex || <span>Sin datos</span>}
                </div>
            </div>
            <div className="contain-row">
                <div>
                    <p><strong>Fecha de ingreso</strong></p>
                    {loading ? <><Skeleton width="100%" /> <br /></> : userData?.data.period_start_format || <span>Sin datos</span>}
                </div>
                <div>
                    <p><strong>Fecha de salida</strong></p>
                    {loading ? <><Skeleton width="100%" /> <br /></> : userData?.data.period_end_format || <span>Sin datos</span>}
                </div>
            </div>
        </div>
    ), [userData, loading]);

    return (
        <div className="wrapper__info__ontime-patient">
            <section className="section__header">
                {!loading ? (
                    <div>
                        <h4 style={{ zIndex: '3', color: '#333' }}>{userData?.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <span style={{ zIndex: '3', color: '#333' }}>
                                Episodio:<br /><strong>{userData?.data?.medical_service?.episode_of_cares?.[0]?.code_episode}</strong>
                            </span>
                            <span style={{ zIndex: '3', color: '#333' }}>
                                Cama:<br /><strong>{userData?.data?.medical_service?.episode_of_cares?.[0]?.bed}</strong>
                            </span>
                        </div>
                    </div>
                ) : (
                    <div style={{ width: '100%' }}>
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                    </div>
                )}
            </section>

            <section className="section__info__patient">
                <div className="title">
                    <span>Información del paciente</span>
                </div>
                {patientInfo}
            </section>

            <section className="section__content__patient">
                <section className="section__navigate">
                    <NavigateOnTime value={activeTab} handleChange={handleTabChange} />
                </section>
                <div className="title">
                    {tabLabelsOnTime[activeTab]}
                </div>
                <div>
                    <Outlet />
                </div>
            </section>
        </div>
    );
};

export default DetailsPatient;
