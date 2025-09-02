import db from "#db/client";
import { createFolder, createFile } from "./queries/query.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  // 3; Complete `SEED.JS` (and necessary queries with 3 folders).
  // Based it off the following: https://youtu.be/9Rx3wy8A4Jo?si=ttHfXnEXDYjVc2cd&t=5350

  const folderA = await createFolder({ name: "Folder_A" });
  await createFile({
    name: `${folderA.name}_01.file`,
    size: 100,
    folder_id: folderA.id,
  });
  await createFile({
    name: `${folderA.name}_02.file`,
    size: 200,
    folder_id: folderA.id,
  });
  await createFile({
    name: `${folderA.name}_03.file`,
    size: 300,
    folder_id: folderA.id,
  });
  await createFile({
    name: `${folderA.name}_04.file`,
    size: 400,
    folder_id: folderA.id,
  });
  await createFile({
    name: `${folderA.name}_05.file`,
    size: 500,
    folder_id: folderA.id,
  });

  const folderB = await createFolder({ name: "Folder_B" });
  await createFile({
    name: `${folderB.name}_01.file`,
    size: 100,
    folder_id: folderB.id,
  });
  await createFile({
    name: `${folderB.name}_02.file`,
    size: 200,
    folder_id: folderB.id,
  });
  await createFile({
    name: `${folderB.name}_03.file`,
    size: 300,
    folder_id: folderB.id,
  });
  await createFile({
    name: `${folderB.name}_04.file`,
    size: 400,
    folder_id: folderB.id,
  });
  await createFile({
    name: `${folderB.name}_05.file`,
    size: 500,
    folder_id: folderB.id,
  });

  const folderC = await createFolder({ name: "Folder_C" });
  await createFile({
    name: `${folderC.name}_01.file`,
    size: 100,
    folder_id: folderC.id,
  });
  await createFile({
    name: `${folderC.name}_02.file`,
    size: 200,
    folder_id: folderC.id,
  });
  await createFile({
    name: `${folderC.name}_03.file`,
    size: 300,
    folder_id: folderC.id,
  });
  await createFile({
    name: `${folderC.name}_04.file`,
    size: 400,
    folder_id: folderC.id,
  });
  await createFile({
    name: `${folderC.name}_05.file`,
    size: 500,
    folder_id: folderC.id,
  });
}
