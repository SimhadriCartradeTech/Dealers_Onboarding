<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include("../config/db.php");

$data = json_decode(
    file_get_contents("php://input")
);

$id = $data->id;

$sql = "DELETE FROM dealers
WHERE id='$id'";


if($conn->query($sql)){

    echo json_encode([
        "message" => "Dealer Deleted"
    ]);

}

?>