# Step-by-step commands (screenshot each result)

After open a terminal and start an interactive shell:

```
mongosh
```
<img src="./screens/2.png" />

### 1. Create/select the database
```js
use contact
```

### 2. Create the collection & insert the 5 documents
```js
db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 },
])
```

### 3. Display all contacts
```js
db.contactlist.find().pretty()
```
<img src="./screens/3.png" />


### 4. Display one contact by ID
Copy an `_id` value from the step 3 output and paste it in below (keep the quotes):
```js
db.contactlist.findOne({ _id: ObjectId("PASTE_ID_HERE") })
```
<img src="./screens/4.png" />

### 5. Contacts with age > 18
```js
db.contactlist.find({ age: { $gt: 18 } }).pretty()
```
<img src="./screens/5.png" />

### 6. Contacts with age > 18 AND name containing "ah"
```js
db.contactlist.find({
  age: { $gt: 18 },
  $or: [
    { firstName: { $regex: "ah", $options: "i" } },
    { lastName: { $regex: "ah", $options: "i" } },
  ],
}).pretty()
```
<img src="./screens/6.png" />

### 7. Rename Kefi Seif → Kefi Anis
```js
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
)
```
<img src="./screens/7.png" />

### 8. Delete contacts aged under 5
```js
db.contactlist.deleteMany({ age: { $lt: 5 } })
```
<img src="./screens/8.png" />

### 9. Display all contacts (final state)
```js
db.contactlist.find().pretty()
```
<img src="./screens/9.png" />


Have a nice coding !