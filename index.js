const express =  require ("express");
const jsonwebtoken = require ("jsonwebtoken")
const bcrypt = require ("bcrypt")
const app = express();
const dbconnection = require("./config/dbconnection")
const user = require ("./config/moodal/user")
const port = 8081;

 let Users = [
    {Id: 101 , username : "Raj" ,  email : "raj@123.com" , password : 123 , mobileNumber: 9876543210 },
    {Id: 102 , username : "Mohan" , email : "mohan@123.com" , password : 456 , mobileNumber: 9876543210},
    {Id: 103 , username : "Sakthi" , email : "sa@123.com" , password : 789 , mobileNumber: 9876543210},
    {Id: 104 , username : "Vel" , email : "vel@123.com", password : 123 , mobileNumber: 9876543210 },
 ]
 let nextId = 105;

app.post("/users/add",(req,res) => {
    const {username , email , password , mobileNumber } = req.body
    if(!username|| !email  || !password || !mobileNumber ){
        return res.status(400).json ({massage:"Product and Price - Required" } );
    }
    const newUser = {
        Id: String(nextId++),
        username : Text(),
        email: String(),
        password : Text(),
        mobileNumber : Number(),
    }; 
     newUser.push(Users);
    res.status(200).json({massage:"New user added" });
})

app.get("/users", (req , res) => {
    res.status(200).json();

})
app.put("/users/:Id" , (req , res) => {
    const Id = Number(req.params.Id);
    const {username , email , password , mobileNumber } = req.body

    const usersIndex = user.findIndex(data => data.Id === Id);

    if (usersIndex === -1){
        return res.status(404).json({massage:"User not found"})
    }
    if (!username && !email  && !password && !mobileNumber){
        return res.status(400).json({massage: "user name pasward - Required"})
    }
    user[usersIndex]={
        ...user[usersIndex],
        ...(username && {usersname}),
        ...(email && {email})
    }
    res.status(200).json(usersIndex[usersIndex]);
})

app.delete("/users/:Id" , (req , res ) => {
    const Id= Number(req.params.Id);

    const usersLength = username.length;
    username = usersname.filter(data => data.Id !==Id) ;

    if (username.length === usersLength){
        return res.status(404).json({massage: "page not found"})       };

        res.json({massage: "user deleted"});
                
})

app.post("auth/register", async (req , res ) => {
    const {username , email , password , mobileNumber } = req.body

    if (emailCheck){
        return res.status(400).json({massage: "already login user"})
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = new user({username , email , password , mobileNumber });
    await newUser.save();
    res.status(200).json({massage: "welcome new user"});
});

    // catch(err){
    // res.status(400).json({massage: "failed"})








dbconnection();
app.listen(port , () => {
    console.log (`server run in ${port}`);

});

