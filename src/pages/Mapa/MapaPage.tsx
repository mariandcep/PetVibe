import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
} from "@vis.gl/react-google-maps";

import { useState } from "react";


const posicion = {
  lat: -12.1212,
  lng: -77.0297,
};
const MapaPage = () => {
    const [mostrarInfo, setMostrarInfo] = useState(false);

const API_KEY = "AIzaSyDwQP8RyvyWj8GfnYN7-h4Fv1jAutmknVA";
  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-serif text-pet-dark mb-4">
          Nuestra Ubicación
        </h1>

        <p className="text-gray-500 mb-10">
          Visítanos y brinda la mejor atención a tu mascota.
        </p>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Información */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-6">
              PetVibe
            </h2>

            <div className="space-y-5">

              <div>

                <h3 className="font-semibold">
                  Dirección
                </h3>

                <p className="text-gray-600">
                  Av. José Pardo 610,
                  Miraflores,
                  Lima
                </p>

              </div>

              <div>

                <h3 className="font-semibold">
                  Horario
                </h3>

                <p className="text-gray-600">
                  Lunes a Domingo
                </p>

                <p className="text-gray-600">
                  8:00 am - 8:00 pm
                </p>

              </div>

              <div>

                <h3 className="font-semibold">
                  Teléfono
                </h3>

                <p className="text-gray-600">
                  +51 987654321
                </p>

              </div>

              <div>

                <h3 className="font-semibold">
                  Correo
                </h3>

                <p className="text-gray-600">
                  Mariangel@petvibe.com
                </p>

              </div>

            </div>

          </div>

          {/* Mapa */}

          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-lg">

            <APIProvider apiKey={API_KEY}>

  <Map
    style={{
      width: "100%",
      height: "550px",
    }}
    defaultCenter={posicion}
    defaultZoom={15}
    gestureHandling="greedy"
    disableDefaultUI={false}
    mapId="petvibe-map"
  >

    <AdvancedMarker
      position={posicion}
      onClick={() => setMostrarInfo(true)}
    />

    {mostrarInfo && (

      <InfoWindow
        position={posicion}
        onCloseClick={() => setMostrarInfo(false)}
      >

        <div>

          <strong>
            🐾 PetVibe Veterinaria Premium
          </strong>

          <br />

          Av. José Pardo 610

          <br />

          Miraflores - Lima

        </div>

      </InfoWindow>

    )}

  </Map>

</APIProvider>

          </div>

        </div>

      </div>

    </div>
  );
};

export default MapaPage;