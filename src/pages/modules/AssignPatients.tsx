import { useEffect, useState } from 'react';
import { MultiSelect } from 'primereact/multiselect';
import { useFetch } from '../../hooks/useFetch';
import { CodeBody } from '../../interfaces/componentsInterface';
import { SearchResponse, assignPharmacist } from '../../interfaces/usersInterface';
import '../../config/localeconfig';
import { locale } from 'primereact/api';

interface AssignPatientsProps {
	codeService: string;
}

export const AssignPatients: React.FC<AssignPatientsProps> = ({ codeService }) => {
	locale('es');

	const [options, setOptions] = useState<any[]>([]);
	const [selectedOptions, setSelectedOptions] = useState<any[]>([]);
	const [loadingGl, setLoadingGl] = useState<boolean>(true);

	const { fetchData: fetchPharmacists } = useFetch<CodeBody, SearchResponse>();
	const { fetchData: assignPharmacist } = useFetch<assignPharmacist, {}>();

	useEffect(() => {
		const fetchPharmacistsData = async () => {
			setLoadingGl(true);
			const resp = await fetchPharmacists('pharmacist/get-pharmacists', 'POST', undefined, { uuid: codeService });
			if (resp) {
				const formattedOptions = resp.respFormat.map((item) => ({
					name: item.name,
					code: item.identification,
					isSelected: item.code
				}));
				setOptions(formattedOptions);
				setSelectedOptions(formattedOptions.filter(item => item.isSelected));
			}
			setLoadingGl(false);
		};
		fetchPharmacistsData();
	}, [codeService, fetchPharmacists]);

	const handleSelectionChange = async (e: any) => {
		const changedOption = options.find(option => selectedOptions.includes(option) !== e.value.includes(option));

		if (changedOption) {
			setLoadingGl(true);
			const { code } = changedOption;
			const isSelected = e.value.includes(changedOption);

			const resp = await assignPharmacist('pharmacist/assign-pharmacists', 'PATCH', undefined, { codeService: codeService, codeUser: code, status: isSelected });

			if (resp) {
				setSelectedOptions(e.value);
			}
			setLoadingGl(false);
		}
	};

	return (
		<MultiSelect
			style={{ width: '100%' }}
			value={selectedOptions}
			onChange={handleSelectionChange}
			maxSelectedLabels={0}
			options={options}
			optionLabel="name"
			filter
			placeholder={loadingGl ? "Cargando..." : "Asignar farmaceutico"}
			disabled={loadingGl}
		/>
	);
};
