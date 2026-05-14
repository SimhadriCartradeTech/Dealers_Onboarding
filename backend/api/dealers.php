<?php

header("Access-Control-Allow-Origin: *");

header("Content-Type: application/json");

include("../config/db.php");

$search = $_GET['search'] ?? '';

$sql = "SELECT * FROM dealers

WHERE dealer_name LIKE '%$search%'

ORDER BY id DESC";

$result = $conn->query($sql);

$data = [];

while($row = $result->fetch_assoc()){

    $data[] = $row;

}

echo json_encode($data);

?>