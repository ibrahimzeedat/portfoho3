<?php
$servername = "localhost";
$username = "root";
$password = ""; // ضع كلمة مرور MySQL إذا عندك
$dbname = "todo_db";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}
?>
