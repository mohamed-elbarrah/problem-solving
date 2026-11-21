<?php 

/*
Format User Profile from API Data

  Task:
    You receive raw user data from an external API (messy format). Write a function formatUser(array
    $raw): array that cleans and structures it.

  Requirements:
    • first_name and last_name → combine into 'full_name' (trimmed, title case)
    • email → lowercase and trimmed
    • phone → remove all non-digit characters, format as: +212-6XX-XXXXXX
    • birth_date (Y-m-d) → calculate 'age' in years
    • Remove any keys not in the final format (whitelist only needed fields)

  Hint:
    Use ucwords() for title case, preg_replace() for phone cleaning, and date_diff() with DateTime for age.
*/

function formatUser(array $raw) {

  // combine first and last name into full_name
  $full_name = strtolower(trim($raw["first_name"] . " " . $raw["last_name"]));

  // email to lowercase and trimmed
  $email = strtolower(trim($raw["email"]));

  // remove non degital char and format phone as +212-6XX-XXXXXX
  $digits = preg_replace('/\D/','', $raw ["phone"] );
  $phone = '+212-' . substr( $digits, 1,3) . '-' . substr( $digits, 4,9) ;

  // format birth day (Y-m-d) and calcule age
  $birth_date = new DateTime($raw["birth_date"]);
  $age = (new DateTime())->diff($birth_date)->y;

  return [
    'full_name' => $full_name,
    'email' => $email,
    'phone' => $phone,
    'age' => $age,
    ];
};


//test
$raw = [
'first_name' => ' ali ', 'last_name' => 'HASSAN',
'email' => ' Ali@TEST.com ',
'phone' => '(0612) 34-5678',
'birth_date' => '1998-05-20',
'extra_junk' => 'ignore this',
];

formatUser($raw);
?>