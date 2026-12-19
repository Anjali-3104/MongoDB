
// Create Database
use College

// Create Collection
db.createCollection("Students")

// Insert Documents
db.Students.insertOne({StudRollNo:1, StudName:'Aarti', Grade:'A+', Hobbies:['Singing', 'Reading', 'Dancing'], Fees:50000})

db.Students.insertMany([
{StudRollNo:2, StudName:'Smith', Grade:'B', Hobbies:['Singing','Dancing'], Fees:50000},
{StudRollNo:3, StudName:'Aanchal', Grade:'A', Hobbies:['Football','Games'], Fees:150000},
{StudRollNo:4, StudName:'Reena', Grade:'A+', Hobbies:['Singing', 'Reading', 'Travelling'], Fees:25000},
{StudRollNo:5, StudName:'Kiran', Grade:'C', Hobbies:['Singing', 'Dancing', 'Driving'], Fees:50000}
])

// 1. Insert at least 5 documents

// 2. Find documents where StudName begins with A and ends with i
db.Students.find({StudName:{$regex:/^A/}})
db.Students.find({StudName:{$regex:/i/}})

// 3. Update Smith's grade to A
db.Students.updateOne({StudName:'Smith'},{$set:{Grade:'A'}})

// 4. Increment Kiran's StudRollNo by 1
db.Students.updateOne({StudName:'Kiran'},{$inc:{StudRollNo:1}})

// 5. Delete student with StudRollNo 4
db.Students.deleteOne({StudRollNo:4})

// 6. Count students with grade B
db.Students.find({Grade:'B'}).count()

// 7. Sort students by StudRollNo in ascending order
db.Students.find().sort({StudRollNo:1})

// 8. Skip first 3 documents and limit to 2 documents
db.Students.find().skip(3).limit(2)

// 9. Find students with grade A and hobbies including Cycling
db.Students.find({$and:[{Grade:'A'},{Hobbies:'Cycling'}]})

// 10. Use $in and $nin
db.Students.find({Grade:{$in:['A','B']}})
db.Students.find({Grade:{$nin:['A','B']}})

// 11. Count total documents in Students collection
db.Students.find().count()

// 12. Group documents based on Grade
db.Students.aggregate([{$group:{_id:'$Grade',count:{$sum:1}}}])

// 13. Find students whose StudRollNo is greater than 5
db.Students.find({StudRollNo:{$gt:5}})

// 14. Find students whose grade is either A or C
db.Students.find({$or:[{Grade:'A'},{Grade:'C'}]})

// 15. Find students with StudRollNo between 3 and 7 (inclusive)
db.Students.find({StudRollNo:{$gte:3,$lte:7}})

// 16. Remove Fees from students with StudRollNo 2 and 3
db.Students.updateMany({StudRollNo:{$in:[2,3]}},{$unset:{Fees:''}})

// 17. Drop Collection and Database
db.Students.drop()
db.dropDatabase()
