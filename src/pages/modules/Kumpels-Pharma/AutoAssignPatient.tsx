import { useContext, useEffect, useState } from 'react';
import { Button } from 'primereact/button';
import AuthContext from '../../../hooks/auth/authContextProvider';
import { useFetch } from '../../../hooks/useFetch';
import { assignPharmacist, verifyAssign } from '../../../interfaces/pharma/usersInterface';
import { Skeleton } from 'primereact/skeleton';
import { AssignPatientsProps } from '../../../interfaces/patientsInterface';



/**
 * Componente para la asignación automática del farmaceutico que está logeado solo para usuarios con rol farmaceutico y hace un llamando
 * a los siguientes endpoints pharmacist/get-assign y pharmacist/auto-assign-pharmacists
 * 
 * @param {AssignPatientsProps} props - Propiedades del componente.
 */
export const AutoAssignPatients: React.FC<AssignPatientsProps> = ({ codeService }: AssignPatientsProps) => {

    const { authState } = useContext(AuthContext);

    const [assigned, setAssigned] = useState<boolean>(false);

	// Estado de carga generalizada
    const [loading, setLoading] = useState<boolean>(true);

    const [buttonLoading, setButtonLoading] = useState<boolean>(false);

    const { fetchData: fetchAssign } = useFetch<assignPharmacist, verifyAssign>();

    const { fetchData: changePharmacistFetch } = useFetch<assignPharmacist, {}>();

    useEffect(() => {
        /**
         * Hook de efecto para obtener el estado de asignación del farmacéutico.
         * Realiza una llamada a la API para verificar la asignación actual.
         */
        const fetchData = async () => {
            const resp = await fetchAssign('pharmacist/get-assign', 'POST', undefined, { codeService: codeService, codeUser: authState.id || '' });
            if (resp?.assigned) {
                setAssigned(true);
            } else {
                setAssigned(false);
            }
            setLoading(false);
        };

        fetchData();
    }, [codeService, fetchAssign, authState.id]);

    /**
     * Maneja la acción de asignar o desasignar automáticamente un farmacéutico.
     */
    const handleAssign = async () => {
        setButtonLoading(true);
        const resp = await changePharmacistFetch('pharmacist/auto-assign-pharmacists', 'PATCH', undefined, { codeService: codeService, codeUser: authState.id || '', status: !assigned });
        if (resp) {
            setAssigned(!assigned);
        }
        setButtonLoading(false);
    };

    if (loading) {
        return <Skeleton width="150px" height="40px" />;
    }

    return (
        <>
            {assigned ? (
                <Button label="Borrar asignación" className='btn_delete_auto_assign'  style={{ width: '150px' }} onClick={handleAssign} disabled={buttonLoading} />
            ) : (
                <Button label="Auto asignar"  className='btn_auto_assign' style={{ width: '150px' }} onClick={handleAssign} disabled={buttonLoading} />
            )}
        </>
    );
};
