import { useState } from "react";
import { useMascotas, useRegistrarMascota, useEliminarMascota, useActualizarMascota } from "./useMascotas";
import type { Mascota } from "../../types/Mascota";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPaw,
    faTrash,
    faPlus,
    faEdit,
} from "@fortawesome/free-solid-svg-icons";

const MascotasPage = () => {
    const { data, isLoading } = useMascotas();

    const [mostrarModal, setMostrarModal] = useState(false);
    const [modoEdicion, setModoEdicion] = useState(false);
    const [idMascotaEditar, setIdMascotaEditar] = useState<number | null>(null);
    const [busqueda, setBusqueda] = useState("");
    const [nombre, setNombre] = useState("");
    const [especie, setEspecie] = useState("");
    const [raza, setRaza] = useState("");
    const [edad, setEdad] = useState("");
    const [peso, setPeso] = useState("");
    const [sexo, setSexo] = useState("Macho");
    const registrarMascota = useRegistrarMascota();
    const actualizarMascota = useActualizarMascota();
    const guardarMascota = () => {

    const datos = {
        nombre,
        especie,
        raza,
        edad: Number(edad),
        peso,
        sexo,
    };

    if (modoEdicion && idMascotaEditar !== null) {

        actualizarMascota.mutate(
            {
                idMascota: idMascotaEditar,
                ...datos,
            },
            {
                onSuccess: () => {

                    setMostrarModal(false);
                    setModoEdicion(false);
                    setIdMascotaEditar(null);

                    setNombre("");
                    setEspecie("");
                    setRaza("");
                    setEdad("");
                    setPeso("");
                    setSexo("Macho");

                },
            }
        );

    } else {

        registrarMascota.mutate(
            datos,
            {
                onSuccess: () => {

                    setMostrarModal(false);

                    setNombre("");
                    setEspecie("");
                    setRaza("");
                    setEdad("");
                    setPeso("");
                    setSexo("Macho");

                },
            }
        );

    }

};
    const [orden, setOrden] = useState<{
        columna: keyof Mascota;
        direccion: "asc" | "desc";
    }>({
        columna: "idMascota",
        direccion: "asc",
    });
    const eliminarMascota = useEliminarMascota();
    const eliminar = (id: number) => {

        const confirmar = window.confirm(
            "¿Deseas eliminar esta mascota?"
        );

        if (!confirmar) return;

        eliminarMascota.mutate(id);

    };
    const ordenarPor = (columna: keyof Mascota) => {

        setOrden((anterior) => ({

            columna,

            direccion:
                anterior.columna === columna &&
                    anterior.direccion === "asc"
                    ? "desc"
                    : "asc",

        }));

    };
    const [paginaActual, setPaginaActual] = useState(1);

    const registrosPorPagina = 3;


    if (isLoading) {
        return (
            <div className="text-center py-20 text-xl">
                Cargando mascotas...
            </div>
        );
    }

    const mascotasFiltradas = data?.filter((mascota) =>

        mascota.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||

        mascota.especie.toLowerCase().includes(busqueda.toLowerCase()) ||

        mascota.raza.toLowerCase().includes(busqueda.toLowerCase())

    );
    const mascotasOrdenadas = [...(mascotasFiltradas ?? [])].sort((a, b) => {

        const valorA = a[orden.columna];
        const valorB = b[orden.columna];

        if (valorA < valorB)
            return orden.direccion === "asc" ? -1 : 1;

        if (valorA > valorB)
            return orden.direccion === "asc" ? 1 : -1;

        return 0;
    });
    const indiceUltimoRegistro = paginaActual * registrosPorPagina;

    const indicePrimerRegistro =
        indiceUltimoRegistro - registrosPorPagina;

    const mascotasPaginadas =
        mascotasOrdenadas.slice(
            indicePrimerRegistro,
            indiceUltimoRegistro
        );

    const totalPaginas = Math.ceil(
        mascotasOrdenadas.length / registrosPorPagina
    );

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">

            {/* ENCABEZADO */}
            <div className="flex justify-between items-center mb-8">

                <div>
                    <h1 className="text-4xl font-serif text-pet-dark flex items-center gap-3">
                        <FontAwesomeIcon
                            icon={faPaw}
                            className="text-pet-primary"
                        />
                        Gestión de Mascotas
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Administra las mascotas registradas.
                    </p>
                </div>

                <button
                    onClick={() => setMostrarModal(true)}
                    className="bg-pet-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition flex items-center gap-2"
                >
                    <FontAwesomeIcon icon={faPlus} />
                    Nueva Mascota
                </button>

            </div>
            <div className="mb-6">

                <input

                    type="text"

                    placeholder="Buscar mascota..."

                    value={busqueda}

                    onChange={(e) => {
                        setBusqueda(e.target.value);
                        setPaginaActual(1);
                    }}

                    className="w-80 border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-pet-primary"

                />

            </div>
            {/* TABLA */}

            <div className="bg-white rounded-2xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-pet-primary text-white">

                        <tr>

                            <th className="py-4">ID</th>

                            <th
                                onClick={() => ordenarPor("nombre")}
                                className="cursor-pointer hover:bg-pet-dark transition"
                            >
                                Nombre
                            </th>

                            <th
                                onClick={() => ordenarPor("especie")}
                                className="cursor-pointer hover:bg-pet-dark transition"
                            >
                                Especie
                            </th>

                            <th
                                onClick={() => ordenarPor("raza")}
                                className="cursor-pointer hover:bg-pet-dark transition"
                            >
                                Raza
                            </th>

                            <th
                                onClick={() => ordenarPor("edad")}
                                className="cursor-pointer hover:bg-pet-dark transition"
                            >
                                Edad
                            </th>

                            <th
                                onClick={() => ordenarPor("peso")}
                                className="cursor-pointer hover:bg-pet-dark transition"
                            >
                                Peso
                            </th>

                            <th
                                onClick={() => ordenarPor("sexo")}
                                className="cursor-pointer hover:bg-pet-dark transition"
                            >
                                Sexo
                            </th>

                            <th>Acciones</th>

                        </tr>

                    </thead>

                    <tbody>

                        {mascotasPaginadas?.map((mascota) => (

                            <tr
                                key={mascota.idMascota}
                                className="text-center border-b hover:bg-gray-50 transition group"
                            >

                                <td className="py-4">
                                    {mascota.idMascota}
                                </td>

                                <td>{mascota.nombre}</td>

                                <td>{mascota.especie}</td>

                                <td>{mascota.raza}</td>

                                <td>{mascota.edad}</td>

                                <td>{mascota.peso} kg</td>

                                <td>{mascota.sexo}</td>

                                <td>

                                    <button
                                        title="Editar"
                                        onClick={() => {
                                            setModoEdicion(true);
                                            setIdMascotaEditar(mascota.idMascota);

                                            setNombre(mascota.nombre);
                                            setEspecie(mascota.especie);
                                            setRaza(mascota.raza);
                                            setEdad(String(mascota.edad));
                                            setPeso(String(mascota.peso));
                                            setSexo(mascota.sexo);

                                            setMostrarModal(true);
                                        }}
                                        className="text-blue-600 hover:text-blue-800 mr-4"
                                    >
                                        <FontAwesomeIcon
                                            icon={faEdit}
                                            className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition"
                                        />
                                    </button>

                                    <button
                                        title="Eliminar"
                                        onClick={() => eliminar(mascota.idMascota)}
                                        className="text-red-600 hover:text-red-800"
                                    >
                                        <FontAwesomeIcon
                                            icon={faTrash}
                                            className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition"
                                        />
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
            <div className="flex justify-center gap-3 mt-6 mb-8">

                {Array.from(
                    { length: totalPaginas },
                    (_, index) => (

                        <button
                            key={index}
                            onClick={() => setPaginaActual(index + 1)}
                            className={`px-4 py-2 rounded-lg font-semibold transition ${paginaActual === index + 1
                                ? "bg-pet-primary text-white"
                                : "bg-gray-200 hover:bg-gray-300"
                                }`}
                        >
                            {index + 1}
                        </button>

                    )
                )}

            </div>



            {mostrarModal && (

                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-8">

                        <h2 className="text-3xl font-serif text-pet-dark mb-8">
                            {modoEdicion ? "Editar Mascota" : "Nueva Mascota"}
                        </h2>

                        <div className="grid grid-cols-2 gap-4">

                            <input
                                type="text"
                                placeholder="Nombre"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                className="border rounded-xl p-3"
                            />

                            <input
                                type="text"
                                placeholder="Especie"
                                value={especie}
                                onChange={(e) => setEspecie(e.target.value)}
                                className="border rounded-xl p-3"
                            />

                            <input
                                type="text"
                                placeholder="Raza"
                                value={raza}
                                onChange={(e) => setRaza(e.target.value)}
                                className="border rounded-xl p-3"
                            />

                            <input
                                type="number"
                                placeholder="Edad"
                                value={edad}
                                onChange={(e) => setEdad(e.target.value)}
                                className="border rounded-xl p-3"
                            />

                            <input
                                type="number"
                                placeholder="Peso"
                                value={peso}
                                onChange={(e) => setPeso(e.target.value)}
                                className="border rounded-xl p-3"
                            />

                            <select
                                value={sexo}
                                onChange={(e) => setSexo(e.target.value)}
                                className="border rounded-xl p-3"
                            >
                                <option>Macho</option>
                                <option>Hembra</option>
                            </select>

                        </div>

                        <div className="flex justify-end gap-3 mt-8">

                            <button
                                onClick={() => setMostrarModal(false)}
                                className="border border-gray-300 px-5 py-3 rounded-xl hover:bg-gray-100 transition"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={guardarMascota}
                                className="bg-pet-primary text-white px-5 py-3 rounded-xl hover:opacity-90"
                            >
                                {modoEdicion ? "Actualizar" : "Guardar"}
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default MascotasPage;