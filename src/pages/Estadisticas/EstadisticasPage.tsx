import { useMemo } from "react";
import { Bar } from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

import { useMascotas } from "../../pages/Macostas/useMascotas";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function EstadisticasPage() {

    const { data: mascotas, isLoading } = useMascotas();

    const totalMascotas = mascotas?.length ?? 0;

    const totalEspecies = mascotas
        ? new Set(mascotas.map((m) => m.especie)).size
        : 0;

    const pesoPromedio = mascotas
        ? (
            mascotas.reduce((sum, m) => sum + Number(m.peso), 0) /
            mascotas.length
        ).toFixed(1)
        : "0";

    const datosGrafico = useMemo(() => {
        if (!mascotas) return null;

        const conteo: Record<string, number> = {};

        mascotas.forEach((mascota) => {
            conteo[mascota.especie] = (conteo[mascota.especie] || 0) + 1;
        });

        return {
            labels: Object.keys(conteo),
            datasets: [
                {
                    label: "Cantidad de mascotas",
                    data: Object.values(conteo),
                    backgroundColor: [
                        "#6B8E23",
                        "#4F7942",
                        "#A3B18A",
                        "#588157",
                        "#3A5A40",
                    ],
                    borderWidth: 1,
                    barPercentage: 0.5,
                    categoryPercentage: 0.6,
                },
            ],
        };
    }, [mascotas]);

    if (isLoading) {
        return <p className="text-center mt-5">Cargando estadísticas...</p>;
    }

    return (
        <div className="container py-5" style={{ marginTop: "100px" }}>

            <h2 className="text-center text-3xl font-bold mb-2">
                Estadísticas de Mascotas
            </h2>

            <p className="text-center text-gray-500 mb-8">
                Visualización de la distribución y métricas de las mascotas registradas en el sistema.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-5xl mx-auto">

                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-5 border-l-4 border-green-600">
                    <h3 className="text-gray-500 text-sm">🐾 Total de Mascotas</h3>
                    <p className="text-3xl font-bold text-green-700">
                        {totalMascotas}
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-5 border-l-4 border-blue-600">
                    <h3 className="text-gray-500 text-sm">🌎 Especies Registradas</h3>
                    <p className="text-3xl font-bold text-blue-700">
                        {totalEspecies}
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-5 border-l-4 border-yellow-500">
                    <h3 className="text-gray-500 text-sm">⚖️ Peso Promedio</h3>
                    <p className="text-3xl font-bold text-yellow-600">
                        {pesoPromedio} kg
                    </p>
                </div>

            </div>
            <div
                className="bg-white rounded shadow p-4"
                style={{ height: "420px" }}
            >
                {datosGrafico && (
                    <Bar
                        data={datosGrafico}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    display: false,
                                },
                                title: {
                                    display: true,
                                    text: "🐾 Distribución de Mascotas por Especie",
                                },
                            },
                        }}
                    />
                )}
            </div>

        </div>
    );
}