// MongoDB CRUD exercise: "contact" database / "contactlist" collection
// Run with: mongosh contact_crud.js
// (or paste block-by-block into `mongosh`)

use("contact");

// --- CREATE ---------------------------------------------------------------

db.contactlist.drop(); // start clean if the script is re-run

const insertResult = db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 },
]);

print("Inserted IDs:", JSON.stringify(insertResult.insertedIds));

// --- READ -------------------------------------------------------------

// 1. Display all of the contact list
print("\n--- All contacts ---");
db.contactlist.find().forEach(printjson);

// 2. Display all information about only one person using his ID
//    (grabs the first inserted document's _id as an example)
const sampleId = insertResult.insertedIds[0];
print("\n--- Contact by ID (" + sampleId + ") ---");
printjson(db.contactlist.findOne({ _id: sampleId }));

// 3. Display all contacts with age > 18
print("\n--- Contacts with age > 18 ---");
db.contactlist.find({ age: { $gt: 18 } }).forEach(printjson);

// 4. Display all contacts with age > 18 AND name containing "ah"
//    ("name" checked across both firstName and lastName, case-insensitive)
print('\n--- Contacts with age > 18 and name containing "ah" ---');
db.contactlist
  .find({
    age: { $gt: 18 },
    $or: [
      { firstName: { $regex: "ah", $options: "i" } },
      { lastName: { $regex: "ah", $options: "i" } },
    ],
  })
  .forEach(printjson);

// --- UPDATE -----------------------------------------------------------

// 5. Change the contact's first name from "Kefi Seif" to "Kefi Anis"
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
);

// --- DELETE -----------------------------------------------------------

// 6. Delete the contacts aged under 5
db.contactlist.deleteMany({ age: { $lt: 5 } });

// 7. Display all of the contact list (final state)
print("\n--- All contacts (after update & delete) ---");
db.contactlist.find().forEach(printjson);
