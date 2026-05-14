<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include("../config/db.php");


$json = file_get_contents("php://input");

$data = json_decode($json);

if(!$data){

    echo json_encode([
        "status" => false,
        "message" => "No Data Received"
    ]);

    exit();

}


$username = $data->username ?? '';
$password = $data->password ?? '';

$captcha = $data->captcha ?? '';

$generatedCaptcha =
$data->generatedCaptcha ?? '';


if($captcha != $generatedCaptcha){

    echo json_encode([
        "status" => false,
        "message" => "Captcha Incorrect"
    ]);

    exit();

}

$sql = "SELECT * FROM users

WHERE username='$username'
AND password='$password'";

$result = $conn->query($sql);


if($result->num_rows > 0){

    echo json_encode([
        "status" => true,
        "message" => "Login Success"
    ]);

}else{

    echo json_encode([
        "status" => false,
        "message" => "Invalid Credentials"
    ]);

}

?>


