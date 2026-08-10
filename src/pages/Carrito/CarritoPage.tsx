import { useCarrito } from '../Carrito/useCarrito';

const CarritoPage = () => {
  const {
    carrito,
    incrementarCantidad,
    disminuirCantidad,
    eliminarDelCarrito,
    vaciarCarrito,
  } = useCarrito();

  const total = carrito.reduce(
    (acc, item) => acc + Number(item.precio) * item.cantidad,
    0
  );

  return (
    <div className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-8">
        Mi Carrito
      </h1>

      {carrito.length === 0 ? (
        <p className="text-gray-500">
          Tu carrito está vacío.
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {carrito.map((item) => (
              <div
                key={item.idservicio}
                className="border rounded-xl p-4 flex justify-between items-center"
              >
                {/* Información */}
                <div className="flex-1">
                  <h3 className="font-bold text-lg">
                    {item.nombre}
                  </h3>

                  <p className="text-gray-500">
                    Precio: S/ {Number(item.precio).toFixed(2)}
                  </p>
                </div>

                {/* Controles */}
                <div className="flex items-center justify-center gap-4 w-48">
                  <button
                    onClick={() =>
                      disminuirCantidad(item.idservicio)
                    }
                    className="w-8 h-8 border rounded-full"
                  >
                    -
                  </button>

                  <span className="font-bold">
                    {item.cantidad}
                  </span>

                  <button
                    onClick={() =>
                      incrementarCantidad(item.idservicio)
                    }
                    className="w-8 h-8 border rounded-full"
                  >
                    +
                  </button>
                </div>

                {/* Subtotal */}
                <div className="w-48 text-right">
                  <p className="font-bold text-lg">
                    S/
                    {(
                      Number(item.precio) *
                      item.cantidad
                    ).toFixed(2)}
                  </p>

                  <button
                    onClick={() =>
                      eliminarDelCarrito(item.idservicio)
                    }
                    className="text-red-500 text-sm hover:underline"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen */}
          <div className="mt-10 flex justify-between items-center">
            <button
              onClick={vaciarCarrito}
              className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-semibold"
            >
              Vaciar carrito
            </button>

            <h2 className="text-3xl font-bold">
              Total: S/ {total.toFixed(2)}
            </h2>
          </div>
        </>
      )}
    </div>
  );
};

export default CarritoPage;