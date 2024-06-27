import { useEffect, useState } from "react";
import CustomTable from "../../components/CustomTable";
import { useFetch } from "../../hooks/useFetch";
import { CodeBody } from "../../interfaces/componentsInterface";
import { DataParaclinical, FirstTable, SecondTable, ThirdTable } from "../../interfaces/paraclinicalInterface";
import { useUserContext } from "../../hooks/contextProviderDetailsPatient";

const Paraclinical = () => {
    const { episodeId } = useUserContext();
    const { fetchData, loading } = useFetch<CodeBody, DataParaclinical[]>();

    const [rows1, setRows1] = useState<FirstTable[]>([]);
    const [rows2, setRows2] = useState<SecondTable[]>([]);
    const [rows3, setRows3] = useState<ThirdTable[]>([]);

    const columns1 = [
        { key: "currentWeight", label: "Peso actual" },
        { key: "usualWeight", label: "Peso usual" },
        { key: "idealWeight", label: "Peso ideal" },
        { key: "size", label: "Talla" },
        { key: "bsa", label: "Superficie Corporal" },
        { key: "imc", label: "IMC" },
        { key: "wl", label: "Pérdida de peso" }
    ];
    const columns2 = [
        { key: "bodyTemperature", label: "Temp. corporal" },
        { key: "bloodPressure", label: "PA (S/D)" },
        { key: "heartRate", label: "FC" },
        { key: "respiratoryRate", label: "FR" },
        { key: "pain", label: "Dolor" }
    ];
    const columns3 = [
        { key: "glucose", label: "Glicemia" },
        { key: "inr", label: "INR" },
        { key: "pt", label: "PT" },
        { key: "ast", label: "AST" },
        { key: "alt", label: "ALT" },
        { key: "cc", label: "Clearance creatinine" },
        { key: "tfg", label: "TFG" }
    ];

    useEffect(() => {
        const getParaclinical = async () => {
            const resp = await fetchData('patients/paraclinicals/details-paraclinical', 'POST', undefined, { 'uuid': episodeId || '' });
            if (resp) {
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
                    });
                });

                setRows1(newRows1);
                setRows2(newRows2);
                setRows3(newRows3);
            }
        };

        getParaclinical();
    }, [episodeId, fetchData]);

    return (
        <section className='wrapper__paraclinical'>
            <CustomTable title="Datos antropométricos y estado nutricional" columns={columns1} rows={rows1} loading={loading} />
            <br />
            <CustomTable title="Signos vitales" columns={columns2} rows={rows2} loading={loading} />
            <br />
            <CustomTable title="Exámenes paraclínicos y cálculos" columns={columns3} rows={rows3} loading={loading} />
        </section>
    );
};

export default Paraclinical;
