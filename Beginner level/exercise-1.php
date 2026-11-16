<?php 

/* 
  Calculate Shopping Cart Total

  Task:
    Write a function cartTotal(array $items): float that takes an array of products and returns the total
    price after applying discounts.

  Requirements:
    • Each item has: name, price, quantity, discount (percentage 0-100)
    • Apply discount per item before multiplying by quantity
    • Round the final total to 2 decimal places
    • Return 0 if the cart is empty

  Hint:
    Discount formula: price * (1 - discount/100). Use array_reduce() or a foreach loop.
    Solution

*/

function cartTotal(array $items) : float {

  // check first items is empty to return 0 and stop the function... 
  if (empty($items)) return 0;

  // we set $total to be 0
  $total = 0;

  // then we execut for loop on the array $items [name, price, quantity, discount]

  foreach ($items as $item) {
    // we calcul the discount first for item
    $discount = $item['price'] * (1 - $item['discount']/100); // Discount formula: price * (1 - discount/100)

    $total += $discount* $item['quantity'];
  }

  // return total rounded to 2 decimal places
  return  round($total, 2);


}

// test
$cart = [
  [
    'name'=> 'shirt',
    'price'=> '50',
    'quantity'=> '2',
    'discount'=> '10',
  ],
  [
    'name'=> 'pants',
    'price'=> '80',
    'quantity'=> '1',
    'discount'=> '3',
  ],
  // [
  //   'name'=> 'shoes',
  //   'price'=> '120',
  //   'quantity'=> '3',
  //   'discount'=> '25',
  // ],
];

echo cartTotal($cart);

?>