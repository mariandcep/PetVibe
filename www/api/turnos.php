<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/config.php";          
        

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $iddoctor = isset($_GET['iddoctor']) ? intval($_GET['iddoctor']) : 0;
    
    if ($iddoctor > 0) {
        $stmt = $pdo->prepare("SELECT idturno, iddoctor, hora, tipo_atencion, imagen, disponible FROM turnos WHERE iddoctor = :iddoctor");
        $stmt->bindParam(':iddoctor', $iddoctor, PDO::PARAM_INT);
        $stmt->execute();
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    } else {
        echo json_encode([]);
    }
} catch (PDOException $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>