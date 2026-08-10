<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/config.php";          


try {

    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8",
        $user,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $datos = json_decode(file_get_contents("php://input"), true);

    $correo = $datos["correo"];
    $password = $datos["password"];

    $stmt = $pdo->prepare("
        SELECT
            idUsuario,
            nombres,
            apellidos,
            correo,
            telefono,
            direccion,
            rol
        FROM usuarios
        WHERE correo = ?
        AND password = ?
    ");

    $stmt->execute([
        $correo,
        $password
    ]);

    $usuario = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($usuario) {

        echo json_encode([
            "success" => true,
            "usuario" => $usuario
        ]);

    } else {

        echo json_encode([
            "success" => false,
            "mensaje" => "Correo o contraseña incorrectos"
        ]);

    }

} catch (PDOException $e) {

    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);

}