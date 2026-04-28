const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const Users = require('./models/users')

app.use(express.json());

app.get('/users',async (req,res) => {

    try{
    const users = await Users.find()
    res.json(users);
    }catch(err){
        res.status(500).send(err.message);

    }
})

app.post('/users',async (req,res) => {

    try{
        const { name , password } = req.body;
        const hashPassword = await bcrypt.hash(req.body.password,10);
        const newUser = new Users({name, password: hashPassword});
        await newUser.save();

        //const user = {name:req.body.name, password:hashPassword}
    res.status(201).send('User created');
    }
    catch{
        res.status(500).send(Error);
    }
})

app.post('/users/login',async (req,res) => 
{
    const {name , password }= req.body;
    const user = await Users.findOne({name})
    if( user == null)
    {
        return res.status(400).send('cannot find user')
    }
    try
    {
        if(await bcrypt.compare(password ,user.password))
        {
            res.send('success')
        }
        else
        {
            res.send('not allowed')
        }
    }
    catch{
        res.status(500).send(Error);
    }
})

app.listen(3000);

mongoose.connect("mongodb+srv://pekka:1234@freelancer.jjye0j5.mongodb.net/authweb?appName=freelancer")
.then(()=> console.log('mongodb connected'))
.catch(()=>{
    console.log('connection failed');
})
