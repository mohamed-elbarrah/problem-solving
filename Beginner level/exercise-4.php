<?php 

/*
Paginate a List of Articles

  Task:
    Write a function paginate(array $items, int $page, int $perPage): array that returns the correct
    page slice of items with pagination metadata.

  Requirements:
    • Return current page items in 'data' key
    • Return: total, per_page, current_page, last_page, has_next, has_prev
    • If page is out of range, return empty data with correct metadata
    • Pages start at 1 (not 0)

  Hint:
    Use array_slice() with offset = ($page - 1) * $perPage. last_page = ceil(total / perPage).
*/


function paginate(array $items, int $page, int $perPage): array{
  // check first the total of data
  $toatalCount = count($items);

  // calcule how many pages
  $lastPage = ceil($toatalCount / $perPage);


  // max page should be last one and min should be first if someone try access less then 1 or greader then last page..
  $page = max(1, min($page, $lastPage));

  // define how many cards to skip( the counting started from 1 but in programing starts from 0 not 1)
  $offset = ($page -1) * $perPage;

  return [
    "adta" => array_slice( $items, $offset, $perPage),
    "total" =>  $toatalCount,
    "per_page" => $perPage,
    "current_page" => $page,
    "last_page" => $lastPage,
    "has_next" => $page < $lastPage ,
    "has_prev" => $page > 1 ,
  ];
};

$articles = array_map(fn($i) => "Article $i", range(1, 23));

print_r(paginate($articles, page: 2, perPage: 5));


?>