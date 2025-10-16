const mongodb = require("mongodb");
const mongoClint = mongodb.MongoClient;
const hostURL = "mongodb://127.0.0.1:27017";
const dbname = "proj-1";

mongoClint.connect(hostURL, (err, res) => {
  if (err) {
    console.log(err + "🔴");
  }
  console.log(res + "🟢");

  const db = res.db(dbname);
  const users = [
    { name: "Rehab", age: 45, city: "mansoura" },
    { name: "noor", age: 20, city: "aswan" },
    { name: "amany", age: 19, city: "cairo" },
    { name: "Zahya", age: 65, city: "alex" },
    { name: "Alhaz", age: 70, city: "mansoura" },
    { name: "shaymaa", age: 20, city: "cairo" },
    { name: "manar", age: 70, city: "aswan" },
  ]; 

/* //users لعرض كل 
  db.collection("users").insertMany(users)
    .then((res) => console.log(res.insertedCount))
    .catch((err) => console.log(err));
 */
  db.collection('users').countDocuments()
.then(count => {
  if(count === 0){
    return db.collection("users").insertMany(users)
  }else{
    console.log("this data is already exit !")
  }
}).then(res => {
  if(res){console.log(res.insertedCount)}
}).catch(err => console.log(err))


// لعرض الي اعمارهم  45
  db.collection("users").find({age: 45}).limit(2).toArray()
  .then(res => console.log(res))
  .catch(err => console.log(err)) 
  

// update
db.collection("users").updateOne({_id: mongodb.ObjectId("68f135c2b1d8fc72107dc5f3")},{
  $set : {name : "khaled" , age : 40 , city : "cairo"},
  $push : {sklis : "drow" },
  }).then(res => console.log(res.modifiedCount))
  .catch(err => console.log(err))

  //inc
db.collection("users").updateOne({_id: mongodb.ObjectId("68f14b924acc952f2eb210b1")},{
  $inc : {age: 20},
  })
  .then(res => console.log(res.modifiedCount))
  .catch(err => console.log(err))

// لعرض الي اعمارهم اصغر من 80
db.collection("users").find({age : {$gt : 80}}).toArray()
.then(res => console.log(res))
  .catch(err => console.log(err))

//  لتحديث كل الي اعمارهم 20 وجعلها 30
db.collection("users").updateMany({age :20},{
  $set : {age : 10}
}).then(res => console.log(res.modifiedCount))
  .catch(err => console.log(err))

//  لتحديث الكل وجعلهم 5
db.collection("users").updateMany({},{
  $set : {age : 5}
}).then(res => console.log(res.modifiedCount))
  .catch(err => console.log(err))

//  اتحديث واحد
db.collection("users").updateOne({_id:mongodb.ObjectId("68f14b924acc952f2eb210b1")},{
  $set : {age : 22}
}).then(res => console.log(res.modifiedCount))
  .catch(err => console.log(err))

// لحذف مستند
db.collection("users").deleteOne({_id:mongodb.ObjectId("68f14168ba856403350fd7be")})
.then(res => console.log(res.deletedCount))
.catch(err => console.log(err))

// لحذف كل الي اعمارهم 30
db.collection("users").deleteMany({})
.then(res => console.log(res.deletedCount))
.catch(err => console.log(err)) 

// city لمسح حقل ال  
db.collection("users").updateOne({_id:mongodb.ObjectId("68f14b924acc952f2eb210b1")},{
  $unset: { city : "mansoura"}
}).then(res => console.log(res.deletedCount))
.catch(err => console.log(err)) 
});
