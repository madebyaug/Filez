import db from "#db/client";

//* - `GET /files` sends array of all files
//   NEEDED CHATGPT AID WITH
// - the name of the containing folder should be included as `folder_name`
export async function getFiles() {
  // TODO - SELECT

  // The structure of this is confusing with the placeholders (e.g: "f" = folder, "fl" = files)
  const result = await db.query(`
    SELECT
      f.id,
      f.name,
      f.size,
      f.folder_id,
      d.name AS folder_name
    FROM files f
    JOIN folders d ON d.id = f.folder_id
    ORDER BY f.folder_id, f.size DESC, f.id DESC;
  `);
  return result.rows;
}

//* - `GET /folders` sends array of all folders
export async function getFolders() {
  // TODO - SELECT
  const result = await db.query("SELECT * FROM folders;");
  return result.rows;
}

//* `GET /folders/:id`
//   NEEDED CHATGPT AID WITH
//     - In your SQL query, use `json_agg` instead of `to_json` for array instead of object.
//     - Sends the folder specified by id, including an array of all files in that folder under
//       the `files` key of the folder object.export async function getFolder(id) {
export async function getFolder(id) {
  // TODO - SELECT

  // The structure of this is confusing with the placeholders (e.g: "f" = folder, "fl" = files)
  const result = await db.query(
    `
    SELECT 
      f.id,
      f.name,
      COALESCE(
        json_agg(
          json_build_object(
            'id', fl.id,
            'name', fl.name,
            'size', fl.size,
            'folder_id', fl.folder_id
          )
        ) FILTER (WHERE fl.id IS NOT NULL), '[]'
      ) AS files
    FROM folders f
    LEFT JOIN files fl ON fl.folder_id = f.id
    WHERE f.id = $1
    GROUP BY f.id, f.name;
    `,
    [id]
  );
  return result.rows[0];
}

export async function createFolder({ name }) {
  // TODO - POST
  const result = `
    INSERT INTO folders (name)
    VALUES ($1)
    RETURNING *;
  `;
  const values = [name];

  const { rows } = await db.query(result, values);
  return rows[0];
}

export async function createFile({ name, size, folder_id }) {
  // TODO - POST
  const result = `
    INSERT INTO files (name, size, folder_id)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;
  const values = [name, size, folder_id];

  const { rows } = await db.query(result, values);
  return rows[0];
}
