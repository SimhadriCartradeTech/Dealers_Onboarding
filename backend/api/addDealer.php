<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include("../config/db.php");

$data = json_decode(
    file_get_contents("php://input")
);

$name = $data->dealer_name;
$email = $data->email;
$phone = $data->phone;
$city = $data->city;

$sql = "INSERT INTO dealers(dealer_name,email,phone,city)
VALUES('$name','$email','$phone','$city' )";

if($conn->query($sql)){

    echo json_encode([
        "message" => "Dealer Added"
    ]);

}

?>