export const CREATE_GET_CATEGORY_TREE_FUNCTION_SQL = `
CREATE OR REPLACE FUNCTION get_category_tree(parent_uuid UUID DEFAULT NULL)
RETURNS JSONB AS $$
WITH RECURSIVE category_tree AS (
  SELECT 
    c.id,
    c.name,
    c.slug,
    c.parent_id,
    c.description,
    c.is_active,
    c.created_at,
    c.updated_at,
    ARRAY[c.id] AS path
  FROM categories c
  WHERE (c.parent_id IS NULL OR c.id = parent_uuid)
  AND c.is_active = true

  UNION ALL

  SELECT 
    ch.id,
    ch.name,
    ch.slug,
    ch.parent_id,
    ch.description,
    ch.is_active,
    ch.created_at,
    ch.updated_at,
    ct.path || ch.id
  FROM categories ch
  JOIN category_tree ct ON ch.parent_id = ct.id
  WHERE ch.is_active = true
)
SELECT COALESCE(jsonb_agg(build_tree), '[]'::jsonb)::jsonb
FROM (
  SELECT jsonb_build_object(
    'id', node.id,
    'name', node.name,
    'slug', node.slug,
    'description', node.description,
    'is_active', node.is_active,
    'created_at', node.created_at,
    'updated_at', node.updated_at,
    'children', (
      SELECT COALESCE(
        jsonb_agg(
          jsonb_build_object(
            'id', c2.id,
            'name', c2.name,
            'slug', c2.slug,
            'description', c2.description,
            'is_active', c2.is_active,
            'created_at', c2.created_at,
            'updated_at', c2.updated_at,
            'children', '[]'::jsonb
          )
        ), '[]'::jsonb
      )
      FROM category_tree c2
      WHERE c2.parent_id = node.id
    )
  ) AS build_tree
  FROM category_tree node
  WHERE (parent_uuid IS NULL AND node.parent_id IS NULL)
    OR (parent_uuid IS NOT NULL AND node.id = parent_uuid)
) final_tree;
$$ LANGUAGE sql STABLE;
`;


export const CREATE_GET_NAVBAR_CATEGORY_TREE_FUNCTION_SQL = `
CREATE OR REPLACE FUNCTION get_navbar_category_tree(parent_uuid UUID DEFAULT NULL)
RETURNS JSONB AS $$
WITH RECURSIVE nav_tree AS (
  SELECT 
    c.id,
    c.name,
    c.slug,
    c.parent_id,
    c.description,
    c.is_active,
    c.show_in_nav,
    c.display_order,
    c.created_at,
    c.updated_at,
    ARRAY[c.id] AS path
  FROM categories c
  WHERE (c.parent_id IS NULL OR c.id = parent_uuid)
    AND c.is_active = true
    AND c.show_in_nav = true

  UNION ALL

  SELECT 
    ch.id,
    ch.name,
    ch.slug,
    ch.parent_id,
    ch.description,
    ch.is_active,
    ch.show_in_nav,
    ch.display_order,
    ch.created_at,
    ch.updated_at,
    nt.path || ch.id
  FROM categories ch
  JOIN nav_tree nt ON ch.parent_id = nt.id
  WHERE ch.is_active = true
    AND ch.show_in_nav = true
)
SELECT COALESCE(jsonb_agg(build_tree ORDER BY build_tree->>'display_order'), '[]'::jsonb)::jsonb
FROM (
  SELECT jsonb_build_object(
    'id', node.id,
    'name', node.name,
    'slug', node.slug,
    'description', node.description,
    'display_order', node.display_order,
    'children', (
      SELECT COALESCE(
        jsonb_agg(
          jsonb_build_object(
            'id', c2.id,
            'name', c2.name,
            'slug', c2.slug,
            'description', c2.description,
            'display_order', c2.display_order,
            'children', '[]'::jsonb
          ) ORDER BY c2.display_order
        ), '[]'::jsonb
      )
      FROM nav_tree c2
      WHERE c2.parent_id = node.id
    )
  ) AS build_tree
  FROM nav_tree node
  WHERE (parent_uuid IS NULL AND node.parent_id IS NULL)
    OR (parent_uuid IS NOT NULL AND node.id = parent_uuid)
  ORDER BY node.display_order
) final_tree;
$$ LANGUAGE sql STABLE;
`;
