import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const generateRandomData = (numPoints:any) => {
    const labels = Array.from({ length: numPoints }, (_, i) => `Point ${i + 1}`);
    const data = Array.from({ length: numPoints }, () => Math.floor(Math.random() * 100));

    return {
        labels,
        datasets: [
            {
                label: 'Tiempo de Llegada',
                data,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                fill: true,
            }
        ]
    };
};

const generateRandomPieData = () => {
    const data = Array.from({ length: 2 }, () => Math.floor(Math.random() * 100));
    const labels = ['Llegada', 'Salida'];

    return {
        labels,
        datasets: [
            {
                data,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)'
                ]
            }
        ]
    };
};

const Statistics = () => {
    const lineChartRef = useRef(null);
    const pieChartRef = useRef(null);

    useEffect(() => {
        const lineChart = new Chart(lineChartRef.current, {
            type: 'line',
            data: generateRandomData(10),
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        const pieChart = new Chart(pieChartRef.current, {
            type: 'pie',
            data: generateRandomPieData(),
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        return () => {
            lineChart.destroy();
            pieChart.destroy();
        };
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <h2>Estadísticas de Tiempo</h2>
            <div style={{ width: '80%', height: '400px' }}>
                <canvas ref={lineChartRef}></canvas>
            </div>
            <div style={{ width: '50%', height: '400px' }}>
                <canvas ref={pieChartRef}></canvas>
            </div>
        </div>
    );
}

export default Statistics;
