import { useEffect, useState } from "react";
import CustomTable from "../../../components/pharma/CustomTable";
import { useFetch } from "../../../hooks/UseFetch";
import { CodeBody } from "../../../interfaces/pharma/componentsInterface";
import { DataParaclinical, FirstTable, SecondTable, ThirdTable } from "../../../interfaces/pharma/paraclinicalInterface";
import { useUserContext } from "../../../hooks/ContextProviderDetailsPatient";

/**
 * Componente Paraclinical que contiene los datos especificos de paraclínicos del paciente
 * 
 * Este componente se encarga de mostrar tres tablas con diferentes cálculos y datos especificos.
 * Utiliza el contexto de usuario para obtener el uuid del episodio o episode_of_care actual del paciente y realiza una
 * una solicitud al endpoint patients/paraclinicals/details-paraclinical para obtener los datos
 * 
 * @component
 * @returns {JSX.Element} El componente Paraclinical.
 */
const Paraclinical = (): JSX.Element => {

    // Obtiene el uuid del episodio del contexto del usuario
    const { episodeId } = useUserContext();

    // Hook personalizado para realizar solicitudes HTTP
    const { fetchData, loading } = useFetch<CodeBody, DataParaclinical[]>();

    // Estados locales para almacenar las filas de las tres tablas
    const [rows1, setRows1] = useState<FirstTable[]>([]);
    const [rows2, setRows2] = useState<SecondTable[]>([]);
    const [rows3, setRows3] = useState<ThirdTable[]>([]);

    // Definición de las columnas para la primera tabla
    const columns1 = [
        { key: "currentWeight", label: "Peso actual" },
        { key: "usualWeight", label: "Peso usual" },
        { key: "idealWeight", label: "Peso ideal" },
        { key: "size", label: "Talla" },
        { key: "bsa", label: "Superficie Corporal" },
        { key: "imc", label: "IMC" },
        { key: "wl", label: "Pérdida de peso" }
    ];

    // Definición de las columnas para la segunda tabla
    const columns2 = [
        { key: "bodyTemperature", label: "Temp. corporal" },
        { key: "bloodPressure", label: "PA (S/D)" },
        { key: "heartRate", label: "FC" },
        { key: "respiratoryRate", label: "FR" },
        { key: "pain", label: "Dolor" }
    ];

    // Definición de las columnas para la tercera tabla
    const columns3 = [
        { key: "glucose", label: "Glicemia" },
        { key: "inr", label: "INR" },
        { key: "pt", label: "PT" },
        { key: "ast", label: "AST" },
        { key: "alt", label: "ALT" },
        { key: "cc", label: "Clearance creatinine" },
        { key: "tfg", label: "TFG" },
        { key: "creatinine", label: "Creatinina" }
    ];

    // Efecto que se ejecuta al montar el componente y cuando cambia episodeId
    useEffect(() => {
        /**
         * Función asincrónica que obtiene los datos paraclínicos y actualiza los estados
         */
        const getParaclinical = async () => {
            const resp = await fetchData('patients/paraclinicals/details-paraclinical', 'POST', undefined, { 'uuid': episodeId || '' });
            if (resp && resp.length >= 1) {
                const newRows1: FirstTable[] = [];
                const newRows2: SecondTable[] = [];
                const newRows3: ThirdTable[] = [];

                resp.forEach((vals: DataParaclinical) => {
                    newRows1.push({
                        currentWeight: vals.currentWeight,
                        currentWeight_date: vals.currentWeight_date,
                        usualWeight: vals.usualWeight,
                        usualWeight_date: vals.usualWeight_date,
                        idealWeight: vals.idealWeight,
                        size: vals.size,
                        size_date: vals.size_date,
                        imc: vals.imc,
                        bsa: vals.bsa,
                        wl: vals.wl
                    });

                    newRows2.push({
                        bodyTemperature: vals.bodyTemperature,
                        bodyTemperature_date: vals.bodyTemperature_date,
                        bloodPressure: vals.bloodPressure,
                        bloodPressure_date: vals.bloodPressure_date,
                        heartRate: vals.heartRate,
                        heartRate_date: vals.heartRate_date,
                        respiratoryRate: vals.respiratoryRate,
                        respiratoryRate_date: vals.respiratoryRate_date,
                        pain: vals.pain
                    });

                    newRows3.push({
                        glucose: vals.glucose,
                        glucose_date: vals.glucose_date,
                        inr: vals.inr,
                        inr_date: vals.inr_date,
                        pt: vals.pt,
                        pt_date: vals.pt_date,
                        ast: vals.ast,
                        ast_date: vals.ast_date,
                        alt: vals.alt,
                        alt_date: vals.alt_date,
                        cc: vals.cc,
                        tfg: vals.tfg,
                        creatinine: vals.creatinine
                    });
                });

                setRows1(newRows1);
                setRows2(newRows2);
                setRows3(newRows3);
            }
        };

        getParaclinical();
    }, [episodeId, fetchData]);

    const convertToCSV = (columns: any, rows: any) => {
        const header = columns.map((col: any) => col.label).join(";");
        const data = rows.map((row: any) => columns.map((col: any) => row[col.key]).join(",")).join("\n");
        return `${header}\n${data}`;
    };

    const downloadCSV = () => {
        const csvContent1 = convertToCSV(columns1, rows1);
        const csvContent2 = convertToCSV(columns2, rows2);
        const csvContent3 = convertToCSV(columns3, rows3);
        const csvContent = `Datos antropométricos y estado nutricional\n${csvContent1}\n\nSignos vitales\n${csvContent2}\n\nExámenes paraclínicos y cálculos\n${csvContent3}`;

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "paraclinical_data.csv");
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className='wrapper__paraclinical'>
            <button className="filter-button-export" onClick={downloadCSV}>
                <i className="fa-solid fa-file-arrow-down"></i>
            </button>
            <CustomTable title="Datos antropométricos y estado nutricional" columns={columns1} rows={rows1} loading={loading} />
            <br />
            <CustomTable title="Signos vitales" columns={columns2} rows={rows2} loading={loading} />
            <br />
            <CustomTable title="Exámenes paraclínicos y cálculos" columns={columns3} rows={rows3} loading={loading} />
            <br />
        </section>
    );
};

export default Paraclinical;
