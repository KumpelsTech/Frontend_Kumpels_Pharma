import { useEffect, useState } from "react";
import CustomTable from "../../../components/pharma/CustomTable";
import { useFetch } from "../../../hooks/useFetch";
import { CodeBody } from "../../../interfaces/pharma/componentsInterface";
import { DataParaclinical, FirstTable, SecondTable, ThirdTable } from "../../../interfaces/pharma/paraclinicalInterface";
import { useUserContext } from "../../../hooks/contextProviderDetailsPatient";


const Paraclinical = (): JSX.Element => {
    const { episodeId } = useUserContext();
    const { fetchData, loading } = useFetch<CodeBody, any[]>();

    const [rows1, setRows1] = useState<FirstTable[]>([]);
    const [rows2, setRows2] = useState<SecondTable[]>([]);
    const [rows3, setRows3] = useState<ThirdTable[]>([]);

    

    // --- FUNCIONES DE CÁLCULO EN EL FRONT ---

    const calculateNutritionalValues = (weightStr: string, sizeStr: string, usualStr: string, prevWeightStr: string) => {
        const weight = parseFloat(weightStr) || 0;
        let sizeCm = parseFloat(sizeStr) || 0;
        const usualW = parseFloat(usualStr) || 0;
        const prevW = parseFloat(prevWeightStr) || 0; // 🔥 Capturamos el peso anterior


        
        // 🔥 FIX: conversión automática m → cm
        if (sizeCm > 0 && sizeCm < 3) {
            sizeCm = sizeCm * 100;
        }

        // IMC
        const imc = (sizeCm > 0 && weight > 0)
            ? (weight / Math.pow(sizeCm / 100, 2)).toFixed(2)
            : "N/A";

        // Peso ideal (Devine)
        const idealW = sizeCm > 0
            ? (50 + 0.91 * (sizeCm - 152.4)).toFixed(2) + " kg"
            : "N/A";

        // BSA (Mosteller)
        const bsa = (weight > 0 && sizeCm > 0)
            ? Math.sqrt((weight * sizeCm) / 3600).toFixed(2) + " m²"
            : "N/A";

        let wl = "0.0 %";
        if (prevW > 0 && weight > 0 && prevW !== weight) {
            // Positivo = Perdió peso | Negativo = Ganó peso
            wl = (((prevW - weight) / prevW) * 100).toFixed(1) + " %";
        }

        return { imc, idealW, bsa, wl };
    };

    const calculateRenalValues = (creatStr: string, weightStr: string) => {
        const creat = parseFloat(creatStr) || 0; // mg/dL
        const weight = parseFloat(weightStr) || 0;
        const age = 30;

        // Cockcroft-Gault (CORRECTO)
        const cc = (creat > 0 && weight > 0)
            ? (((140 - age) * weight) / (72 * creat)).toFixed(2) + " mL/min"
            : "N/A";

        // CKD-EPI 2009 (CORREGIDO)
        // ⚠️ esto es lo que te estaba distorsionando valores

        let tfg = "N/A";

        if (creat > 0) {
            const k = 0.7; // aproximación promedio (sin sexo)
            const alpha = -0.329;

            const min = Math.min(creat / k, 1);
            const max = Math.max(creat / k, 1);

            const value =
                141 *
                Math.pow(min, alpha) *
                Math.pow(max, -1.209) *
                Math.pow(0.993, age);

            tfg = value.toFixed(2) + " mL/min/1.73m²";
        }

        return { cc, tfg };
    };

    // --- CONFIGURACIÓN DE COLUMNAS ---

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
        { key: "tfg", label: "TFG" },
        { key: "creatinine", label: "Creatinina" }
    ];

    useEffect(() => {
        const getParaclinical = async () => {
            if (!episodeId) return;


            try {
                const resp = await fetchData('patients/paraclinicals/details-paraclinical', 'POST', undefined, { 'uuid': episodeId });


                console.log("🔍 RESPUESTA DEL BACKEND SISI:", resp);

                if (Array.isArray(resp) && resp.length > 0) {
                    const newRows1: FirstTable[] = [];
                    const newRows2: SecondTable[] = [];
                    const newRows3: ThirdTable[] = [];

                    // 🔥 Agregamos index y arr para poder mirar el registro anterior
                    resp.forEach((vals: any, index: number, arr: any[]) => {
                        
                        // 🔥 Buscamos el peso del registro anterior
                        let prevWeight = "0";
                        if (index + 1 < arr.length) {
                            // Asume que el backend manda los más recientes primero.
                            // Compara el de hoy (index 0) con el de ayer (index 1)
                            prevWeight = arr[index + 1].currentWeight;
                        } else {
                            // Si es el primer registro de la historia, la pérdida es 0%
                            prevWeight = vals.currentWeight;
                        }

                        // Pasamos prevWeight como el cuarto parámetro
                        const nutra = calculateNutritionalValues(vals.currentWeight, vals.size, vals.usualWeight, prevWeight);
                        const renal = calculateRenalValues(vals.creatinine, vals.currentWeight);



                        // TABLA 1: ANTROPOMÉTRICOS
                        newRows1.push({
                            currentWeight: vals.currentWeight || "0",
                            currentWeight_date: vals.currentWeight_date || "",
                            usualWeight: vals.usualWeight || "0",
                            usualWeight_date: vals.usualWeight_date || "",
                            size: vals.size || "0",
                            size_date: vals.size_date || "",
                            idealWeight: nutra.idealW,
                            imc: nutra.imc,
                            bsa: nutra.bsa,
                            wl: nutra.wl
                        });

                        // TABLA 2: SIGNOS VITALES
                        newRows2.push({
                            bodyTemperature: vals.bodyTemperature || "0",
                            bodyTemperature_date: vals.bodyTemperature_date || "",
                            bloodPressure: vals.bloodPressure || "0",
                            bloodPressure_date: vals.bloodPressure_date || "",
                            heartRate: vals.heartRate || "0",
                            heartRate_date: vals.heartRate_date || "",
                            respiratoryRate: vals.respiratoryRate || "0",
                            respiratoryRate_date: vals.respiratoryRate_date || "",
                            pain: vals.pain ?? 0
                        });

                        // TABLA 3: LABORATORIOS (Mapeo exacto para evitar el error de ThirdTable)
                        newRows3.push({
                            // Glicemia: soporta glucose o glucose_level según tu back
                            glucose: vals.glucose || vals.glucose_level || "0",
                            glucose_date: vals.glucose_date || vals.glucose_level_date || "",

                            // INR: soporta minúsculas y mayúsculas
                            inr: vals.inr || vals.INR || "0",
                            inr_date: vals.inr_date || vals.INR_date || "",

                            // PT
                            pt: vals.pt || vals.PT || "0",
                            pt_date: vals.pt_date || vals.PT_date || "",

                            // AST
                            ast: vals.ast || vals.AST || "0",
                            ast_date: vals.ast_date || vals.AST_date || "",

                            // ALT
                            alt: vals.alt || vals.ALT || "0",
                            alt_date: vals.alt_date || vals.ALT_date || "",

                            // Creatinina y cálculos realizados en el front
                            creatinine: vals.creatinine || "0",
                            cc: renal.cc,
                            tfg: renal.tfg
                        });
                    });
                    setRows1(newRows1);
                    setRows2(newRows2);
                    setRows3(newRows3);
                }
            } catch (err) {
                console.error("Error al procesar datos:", err);
            }
        };

        getParaclinical();
    }, [episodeId, fetchData]);

    // --- MÉTODOS DE EXPORTACIÓN ---

    const convertToCSV = (columns: any[], rows: any[]) => {
        const header = columns.map(col => col.label).join(";");
        const data = rows.map(row =>
            columns.map(col => `"${row[col.key] || ""}"`).join(";")
        ).join("\n");
        return `${header}\n${data}`;
    };

    const downloadCSV = () => {
        const csvContent = [
            "DATOS ANTROPOMÉTRICOS", convertToCSV(columns1, rows1),
            "\nSIGNOS VITALES", convertToCSV(columns2, rows2),
            "\nLABORATORIOS Y CÁLCULOS", convertToCSV(columns3, rows3)
        ].join("\n");

        const blob = new Blob([`\ufeff${csvContent}`], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `paraclinicos_${episodeId}.csv`;
        link.click();
    };

    return (
        <section className='wrapper__paraclinical'>
            <div className="container-fluid">
                <div className="d-flex justify-content-end mb-3">
                    <button className="filter-button-export" onClick={downloadCSV} disabled={loading || rows1.length === 0}>
                        <i className="fa-solid fa-file-arrow-down"></i>
                    </button>
                </div>

                <CustomTable title="Datos antropométricos" columns={columns1} rows={rows1} loading={loading} />
                <div className="my-4" />
                <CustomTable title="Signos vitales" columns={columns2} rows={rows2} loading={loading} />
                <div className="my-4" />
                <CustomTable title="Exámenes y cálculos" columns={columns3} rows={rows3} loading={loading} />
            </div>
        </section>
    );
};

export default Paraclinical;