<?php
    $firstname = $_POST["firstname"];
    $middlename = $_POST["middlename"];
    $lastname = $_POST["lastname"];
    $idnumber = $_POST["idnumber"];
    $technology = $_POST["technology"];
    $batch = $_POST["batch"];
    $contactnumber = $_POST["contactnumber"];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Details</title>
</head>
<body>
    <?php
        echo "Registered Successfully!!. <br> Here are your details: ";
        echo "First Name: $firstname<br>";
        echo "Middle Name: $middlename<br>";
        echo "Last Name: $lastname<br>";
        echo "ID Number: $idnumber<br>";
        echo "Technology: $technology<br>";
        echo "Batch: $batch<br>";
    ?>
</body>
</html>