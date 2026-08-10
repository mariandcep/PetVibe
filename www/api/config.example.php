<?php

$host = "TU_HOST";
$user = "TU_USUARIO";
$password = "TU_CONTRASEÑA";
$dbname = "TU_BASE_DE_DATOS";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8",
        $user,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Error de conexión a la base de datos.");
}
?>