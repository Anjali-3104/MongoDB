
// 1. Show databases
show dbs

// 2. Select Company database
use Company

// 3. Create Employees collection
db.createCollection('Employees')

// 4. Insert one employee
db.Employees.insertOne({
    ID: 1,
    EName: 'Ram',
    Salary: 20000
})

// 5. Display all employees
db.Employees.find()

// 6. Find employee by ID
db.Employees.find({ID: 1})

// 7. Insert multiple employees
db.Employees.insertMany([
    {ID: 2, Ename: 'Atharv', Salary: 30000},
    {ID: 3, Ename: 'Anjali', Salary: 50000},
    {ID: 4, Ename: 'Riya', Salary: 30000}
])

// 8. Insert employee without Salary
db.Employees.insertOne({
    ID: 5,
    Ename: 'Sita'
})

// 9. Find employee by name
db.Employees.find({Ename: 'Sita'})

// 10. Update employee salary
db.Employees.updateOne(
    {EName: 'Gita'},
    {$set: {Salary: 15000}}
)

// 11. Show collections
show collections

// 12. Create Department collection
db.Department.insertOne({
    Did: 101,
    Dname: 'MCA'
})

// 13. Show collections again
show collections
