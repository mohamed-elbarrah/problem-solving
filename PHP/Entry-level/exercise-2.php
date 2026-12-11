<?php 

/*
  Password Strength Checker

  Task
    Write a function checkPassword(string $pass): array that checks a password and returns its
    strength level and a list of failed rules.

  Requirements:
    • Minimum 8 characters
    • At least one uppercase letter
    • At least one number
    • At least one special character (!@#$%^&*)
    • Return: ['strength' => 'weak|medium|strong', 'errors' => [...]]
    • Strong = all rules pass. Medium = 3 rules. Weak = less than 3.

  Hint
    Use preg_match() for each rule. Count how many rules pass to determine strength.
*/

function checkPassword ( string $pass) : array {

  $errors = [];

  // is the password at least 8 characters???
  if (strlen($pass) < 8) $errors[] = 'Min 8 characters';

  // does it contain an uppercase letter???
  if (!preg_match('/[A-Z]/', $pass)) $errors[] = 'Needs an uppercase letter';

  // does it contain a number???
  if (!preg_match('/[0-9]/',$pass)) $errors[] = 'Need a number';

  // does it contain one of the allowed special characters???
  if (!preg_match('/[!@#$%^&*]/',$pass)) $errors[] = 'Need contain one of special character: !@#$%^&*';

  // calcul passed rules (total rules is 4 in this case)
  $passed = 4 - count($errors);

  $strength = match (true) {
    $passed === 4 => 'strong',
    $passed === 3 => 'medium',
    default => 'weak'
  };

  return ['strength' => $strength, 'passed'=>$passed, 'errors' => $errors];

}

//test
print_r(checkPassword('Hello@1')); 
echo'<br>';
print_r(checkPassword('Hello@123')); 

?>