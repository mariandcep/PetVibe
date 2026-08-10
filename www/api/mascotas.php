<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/config.php";          


try {

    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8",
        $user,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // =======================
    // LISTAR MASCOTAS (GET)
    // =======================
    if ($_SERVER["REQUEST_METHOD"] == "GET") {

        $stmt = $pdo->prepare("
            SELECT
                idMascota,
                nombre,
                especie,
                raza,
                edad,
                peso,
                sexo
            FROM mascotas
        ");

        $stmt->execute();

        echo json_encode(
            $stmt->fetchAll(PDO::FETCH_ASSOC)
        );

        exit();
    }

    // =======================
    // REGISTRAR MASCOTA (POST)
    // =======================
    if ($_SERVER["REQUEST_METHOD"] == "POST") {

        $datos = json_decode(file_get_contents("php://input"), true);

        $stmt = $pdo->prepare("
            INSERT INTO mascotas
            (nombre, especie, raza, edad, peso, sexo)
            VALUES (?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $datos["nombre"],
            $datos["especie"],
            $datos["raza"],
            $datos["edad"],
            $datos["peso"],
            $datos["sexo"]
        ]);

        echo json_encode([
            "mensaje" => "Mascota registrada correctamente"
        ]);

        exit();
    }

    // =======================
    // ACTUALIZAR MASCOTA (PUT)
    // =======================
    if ($_SERVER["REQUEST_METHOD"] == "PUT") {

    $datos = json_decode(file_get_contents("php://input"), true);

    $stmt = $pdo->prepare("
        UPDATE mascotas
        SET
            nombre = ?,
            especie = ?,
            raza = ?,
            edad = ?,
            peso = ?,
            sexo = ?
        WHERE idMascota = ?
    ");

    $resultado = $stmt->execute([
        $datos["nombre"],
        $datos["especie"],
        $datos["raza"],
        $datos["edad"],
        $datos["peso"],
        $datos["sexo"],
        $datos["idMascota"]
    ]);

    echo json_encode([
        "resultado" => $resultado,
        "filasAfectadas" => $stmt->rowCount(),
        "datos" => $datos
    ]);

    exit();
}

    // =======================
    // ELIMINAR MASCOTA (DELETE)
    // =======================
    if ($_SERVER["REQUEST_METHOD"] == "DELETE") {

        $datos = json_decode(file_get_contents("php://input"), true);

        $stmt = $pdo->prepare("
            DELETE FROM mascotas
            WHERE idMascota = ?
        ");

        $stmt->execute([
            $datos["idMascota"]
        ]);

        echo json_encode([
            "mensaje" => "Mascota eliminada correctamente"
        ]);

        exit();
    }

} catch (PDOException $e) {

    echo json_encode([
        "error" => $e->getMessage()
    ]);

}
?>