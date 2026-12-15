
/*
MongoDB Practical
Date: 15/12/2026
Database: Company
Collection: Employees
*/

// Select Database
db = db.getSiblingDB("Company");


// 1. UPDATE MANY RECORDS
// Add Hobbies to all employees

db.Employees.updateMany(
    {},
    {$set: {Hobbies: ['Dancing', 'Singing']}}
);


// 2. FIND ONE RECORD
// Find one employee who likes Singing

db.Employees.findOne({Hobbies: 'Singing'});


// 3. FIND RECORDS
// Find employees who like Reading

db.Employees.find({Hobbies: 'Reading'});


// 4. COUNT DOCUMENTS
// Count employees who like Singing

db.Employees.countDocuments({Hobbies: 'Singing'});


// 5. UPDATE ONE RECORD
// Add ID cards details to Riya

db.Employees.updateOne(
    {Ename: 'Riya'},
    {$set: {idcards: {hadpancard: true, hasaadharcard: false}}}
);


// 6. UPDATE HOBBIES
// Update Anjali's hobbies

db.Employees.updateOne(
    {Ename: 'Anjali'},
    {$set: {Hobbies: ['Reading', 'Singing', 'Travelling']}}
);


// 7. FIND NESTED DOCUMENT
// Find employees having PAN card

db.Employees.find({'idcards.hadpancard': true});


// 8. DISPLAY ALL EMPLOYEES

db.Employees.find();


// 9. COMPARISON OPERATORS

// Greater than
db.Employees.find({Salary: {$gt: 20000}});

// Less than
db.Employees.find({Salary: {$lt: 20000}});

// Greater than or equal to
db.Employees.find({Salary: {$gte: 20000}});

// Less than or equal to
db.Employees.find({Salary: {$lte: 20000}});

// Not equal to
db.Employees.find({Salary: {$ne: 30000}});


// 10. BETWEEN TWO VALUES
// Find employees whose Age is between 15 and 25

db.Employees.find({Age: {$gte: 15, $lte: 25}});


// 11. IN OPERATOR

db.Employees.find({
    Ename: {$in: ['Anjali', 'Riya']}
});


// 12. NOT IN OPERATOR

db.Employees.find({
    Ename: {$nin: ['Anjali', 'Riya']}
});


// 13. AND OPERATOR

db.Employees.find({
    $and: [
        {Salary: 30000},
        {Ename: 'Atharv'}
    ]
});


// 14. INCREMENT SALARY OF RAM BY 100

db.Employees.updateOne(
    {EName: 'Ram'},
    {$inc: {Salary: 100}}
);


// 15. INCREMENT SALARY OF ALL EMPLOYEES BY 1000

db.Employees.updateMany(
    {},
    {$inc: {Salary: 1000}}
);


// 16. DISPLAY ALL EMPLOYEES

db.Employees.find();
