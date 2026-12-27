<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo 'Method not allowed';
  exit;
}
if (!empty($_POST['website'])) {
  header('Location: join.html?sent=1');
  exit;
}
$to = 'hcdg@example.org'; // ← CHANGE THIS
$subject = 'HCDG membership application';
$fields = ['name','address','origin','dob','phone','email','type','org','agree'];
$lines = [];
foreach ($fields as $f) {
  $val = trim($_POST[$f] ?? '');
  if ($val !== '') $lines[] = ucfirst($f) . ': ' . $val;
}
$body = "New application from the website:\n\n" . implode("\n", $lines);
$headers  = "From: website@hcdgkakinzi.org\r\n";
$headers .= "Reply-To: " . (filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL) ?: 'noreply@hcdgkakinzi.org') . "\r\n";
mail($to, $subject, $body, $headers);
header('Location: join.html?sent=1');
exit;