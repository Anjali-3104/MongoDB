Microsoft Windows [Version 10.0.26300.10251]
(c) Microsoft Corporation. All rights reserved.

C:\Users\gaikw>mongosh
Current Mongosh Log ID: 6b236b7d8a3f99f74bcd71dc
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.4
Using MongoDB:          9.0.9
Using Mongosh:          2.14.4

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-12-17T10:26:05.172+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> show dbs
Company  108.00 KiB
admin     40.00 KiB
config    36.00 KiB
local     72.00 KiB
test> use Company
switched to db Company
Company> show collections
Department
Employees
Company> db.Employees.find({Salary:{$ne:30000}})
[
  {
    _id: ObjectId('6b1afd7cb8a99066c5a624bb'),
    ID: 1,
    EName: 'Ram',
    Salary: 26600,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Salary: 56000,
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'Riya',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  },
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.find({EName: {$regex"/^s/}})
Uncaught:
SyntaxError: Unterminated string constant. (1:33)

> 1 | db.Employees.find({EName: {$regex"/^s/}})
    |                                  ^
  2 |

Company> db.Employees.find({EName: {$regex:/^s/}})

Company> db.Employees.find({EName: {$regex:/^a/}})

Company> db.Employees.find({EName: {$regex:'^s', $options:'i'}})

Company> db.Employees.find({EName: {$regex:'^a', $options:'i'}})

Company> db.Employees.find({Ename: {$regex:'^a', $options:'i'}})
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Salary: 56000,
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  }
]
Company> db.Employees.find({Ename: {$regex:'^s', $options:'i'}})
[
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.find({Ename: {$regex:/^a/}})

Company> db.Employees.updateOne({Ename:'Riya'},{$set:{Ename:'riya'}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
Company> db.Employees.find({Ename:'riya'})
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  }
]
Company> db.Employees.find({Ename: {$regex:/^r/}})
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  }
]
Company> db.Employees.find({Ename: {$regex:/r$/}})

Company> db.Employees.find({Ename: {$regex:/m$/}})

Company> db.Employees.find({Ename: {$regex:/i$/}})
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Salary: 56000,
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  }
]
Company> db.Employees.find({EName: {$regex:/m$/}})
[
  {
    _id: ObjectId('6b1afd7cb8a99066c5a624bb'),
    ID: 1,
    EName: 'Ram',
    Salary: 26600,
    Hobbies: [ 'Dancing', 'Singing' ]
  }
]
Company> db.Employees.find({EName: {$regex:/m$/, $options:'m'}})
[
  {
    _id: ObjectId('6b1afd7cb8a99066c5a624bb'),
    ID: 1,
    EName: 'Ram',
    Salary: 26600,
    Hobbies: [ 'Dancing', 'Singing' ]
  }
]
Company> db.Employees.find({Ename:/a//, $options: 'i'})
Uncaught:
SyntaxError: Unexpected token (1:29)

> 1 | db.Employees.find({Ename:/a//, $options: 'i'})
    |                              ^
  2 |

Company> db.Employees.find({Ename:{$regex:/a//, $options: 'i'})
Uncaught:
SyntaxError: Unexpected token (1:37)

> 1 | db.Employees.find({Ename:{$regex:/a//, $options: 'i'})
    |                                      ^
  2 |

Company> db.Employees.find({Ename:{$regex:/a/, $options: 'i'})
Uncaught:
SyntaxError: Unexpected token, expected "," (1:52)

> 1 | db.Employees.find({Ename:{$regex:/a/, $options: 'i'})
    |                                                     ^
  2 |

Company> db.Employees.find({Ename:{$regex:/a/, $options: 'i'}})
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Salary: 56000,
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  },
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.find({_id: ObjectId('6b1afd7cb8a99066c5a624bb'),},{EName:1, Salary: 1, _id:0})
[ { EName: 'Ram', Salary: 26600 } ]
Company> db.Employees.find({}, {Ename:1, Salary:1,_id:0})
[
  { Salary: 26600 },
  { Ename: 'Atharv', Salary: 36000 },
  { Ename: 'Anjali', Salary: 56000 },
  { Ename: 'riya', Salary: 36000 },
  { Ename: 'Sita', Salary: 6000 }
]
Company> db.Employees.find({}, {EName:1, Salary:1,_id:0})
[
  { EName: 'Ram', Salary: 26600 },
  { Salary: 36000 },
  { Salary: 56000 },
  { Salary: 36000 },
  { Salary: 6000 }
]
Company>

Company> db.Employees.find().skip(1).limit(2)
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Salary: 56000,
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  }
]
Company> db.Employees.find().skip(2).limit(4)
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Salary: 56000,
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  },
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.find({ID:{$in:[3,4]}},{$set:{Salary:null}})
MongoServerError[Location16410]: Consider using $getField or $setField for a field path with '.' or '$'. :: caused by :: FieldPath field names may not start with '$', given '$set'.
Company> db.Employees.updateMany({ID:{$in:[3,4]}},{$set:{Salary:null}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 2,
  modifiedCount: 2,
  upsertedCount: 0
}
Company> db.Employees.find()
[
  {
    _id: ObjectId('6b1afd7cb8a99066c5a624bb'),
    ID: 1,
    EName: 'Ram',
    Salary: 26600,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Salary: null,
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Salary: null,
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  },
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.updateMany({ID:{$in:[3,4]}},{$unset:{Salary:null}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 2,
  modifiedCount: 2,
  upsertedCount: 0
}
Company> db.Employees.find()
[
  {
    _id: ObjectId('6b1afd7cb8a99066c5a624bb'),
    ID: 1,
    EName: 'Ram',
    Salary: 26600,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  },
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.updateMany({ID:{$in:[3,4]}},{$unset:{Salary:''}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 2,
  modifiedCount: 0,
  upsertedCount: 0
}
Company> db.Employees.find()
[
  {
    _id: ObjectId('6b1afd7cb8a99066c5a624bb'),
    ID: 1,
    EName: 'Ram',
    Salary: 26600,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  },
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.deleteOne({EName:'Ram'})
{ acknowledged: true, deletedCount: 1 }
Company> db.Employees.find()
[
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bc'),
    ID: 2,
    Ename: 'Atharv',
    Salary: 36000,
    Hobbies: [ 'Dancing', 'Singing' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624bd'),
    ID: 3,
    Ename: 'Anjali',
    Hobbies: [ 'Reading', 'Singing', 'Travelling' ]
  },
  {
    _id: ObjectId('6b1afdb2b8a99066c5a624be'),
    ID: 4,
    Ename: 'riya',
    Hobbies: [ 'Dancing', 'Singing' ],
    idcards: { hadpancard: true, hasaadharcard: false }
  },
  {
    _id: ObjectId('6b1afdbdb8a99066c5a624bf'),
    ID: 5,
    Ename: 'Sita',
    Hobbies: [ 'Dancing', 'Singing' ],
    Salary: 6000
  }
]
Company> db.Employees.deleteMany({Salary:15000})
{ acknowledged: true, deletedCount: 0 }
Company> db.Employees.deleteMany({Salary:25000})
{ acknowledged: true, deletedCount: 0 }
Company> db.Employees.deleteMany({Salary:6000})
{ acknowledged: true, deletedCount: 1 }
Company> db.Department.drop()
true
Company> db.dropCompany()
TypeError: db.dropCompany is not a function
Company> db.dropDatabase()
{ ok: 1, dropped: 'Company' }
Company>