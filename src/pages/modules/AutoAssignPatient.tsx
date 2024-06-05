import { useContext, useEffect, useState } from 'react';
import { Button } from 'primereact/button';
import AuthContext from '../../hooks/auth/authContextProvider';
import { useFetch } from '../../hooks/useFetch';
import { assignPharmacist, verifyAssign } from '../../interfaces/usersInterface';
import { Skeleton } from 'primereact/skeleton';

interface AssignPatientsProps {
	codeService: string;
}

export const AutoAssignPatients: React.FC<AssignPatientsProps> = ({ codeService }) => {
	const { authState } = useContext(AuthContext);
	const [assigned, setAssigned] = useState(false);
	const [loading, setLoading] = useState(true);
	const [buttonLoading, setButtonLoading] = useState(false);

	const { fetchData: fetchAssign } = useFetch<assignPharmacist, verifyAssign>();
	const { fetchData: changePharmacistFetch } = useFetch<assignPharmacist, {}>();

	useEffect(() => {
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
				<Button label="Borrar asignación" severity="danger" style={{ width: '150px' }} onClick={handleAssign} disabled={buttonLoading} />
			) : (
				<Button label="Auto asignar" style={{ width: '150px' }} onClick={handleAssign} disabled={buttonLoading} />
			)}
		</>
	);
};
