export const FIND_PRODUCT_IDS_MATCHING_ALL_CATEGORIES_SQL = `
  SELECT pc.product_id
  FROM product_categories pc
  WHERE pc.category_id = ANY($1::uuid[])
  GROUP BY pc.product_id
  HAVING COUNT(DISTINCT pc.category_id) = $2;
`;