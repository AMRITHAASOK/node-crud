
//mongoose is used to connect node and mongodb => npm i mongoose

const mongoose = require('mongoose')

const connectionString = 'mongodb+srv://amritha:luminar@cluster0.o7wleqy.mongodb.net/usm?retryWrites=true&w=majority&appName=Cluster0'

mongoose.connect(connectionString).then(res=>{
    console.log("server is connected to DB");
    
})
.catch(err=>{
    console.log("Error",+err);
    
})


