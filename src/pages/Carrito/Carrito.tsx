import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Servicio } from "../../types/Servicio";
import type { CarritoItem } from "./CarritoItem";

interface CarritoContextType {
  carrito: CarritoItem[];
  agregarAlCarrito: (
    servicio: Servicio,
    cantidad?: number
  ) => void;
  incrementarCantidad: (id: number) => void;
  disminuirCantidad: (id: number) => void;
  eliminarDelCarrito: (id: number) => void;
  vaciarCarrito: () => void;
}

export const CarritoContext =
  createContext<CarritoContextType | null>(null);

export const CarritoProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [carrito, setCarrito] = useState<CarritoItem[]>(() => {
    const carritoGuardado = localStorage.getItem("carrito");

    return carritoGuardado
      ? JSON.parse(carritoGuardado)
      : [];
  });
  useEffect(() => {
    localStorage.setItem(
      "carrito",
      JSON.stringify(carrito)
    );
  }, [carrito]);

  useEffect(() => {
    const sincronizarCarrito = (
      event: StorageEvent
    ) => {

      if (event.key === "carrito") {

        setCarrito(
          event.newValue
            ? JSON.parse(event.newValue)
            : []
        );

      }

    };

    window.addEventListener(
      "storage",
      sincronizarCarrito
    );

    return () => {
      window.removeEventListener(
        "storage",
        sincronizarCarrito
      );
    };

  }, []);

  const agregarAlCarrito = (
    servicio: Servicio,
    cantidad: number = 1
  ) => {

    setCarrito((prev) => {

      const existe = prev.find(
        (item) => item.idservicio === servicio.idservicio
      );

      if (existe) {

        return prev.map((item) =>
          item.idservicio === servicio.idservicio
            ? {
              ...item,
              cantidad: item.cantidad + cantidad,
            }
            : item
        );

      }

      return [
        ...prev,
        {
          ...servicio,
          cantidad,
        },
      ];

    });

  };

  const incrementarCantidad = (id: number) => {
    setCarrito((prev) =>
      prev.map((item) =>
        item.idservicio === id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  };

  const disminuirCantidad = (id: number) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.idservicio === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id: number) => {
    setCarrito((prev) =>
      prev.filter((item) => item.idservicio !== id)
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        incrementarCantidad,
        disminuirCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
