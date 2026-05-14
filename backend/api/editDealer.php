<?php

use MongoDB\Builder\Update;

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include("../config/db.php");

$data = json_decode(
    file_get_contents("php://input")
);
$id=$data->id;
$name = $data->dealer_name;
$email = $data->email;
$phone = $data->phone;
$city = $data->city;


$sql="UPDATE dealers
SET dealer_name='$name',email='$email',phone='$phone',city='$city'
WHERE id='$id'";

if($conn->query($sql)){

    echo json_encode([
        "message" => "Dealer Added"
    ]);

}

?>