require('dotenv').config()

const express =  require('express')
const cors = require('cors')
const db = require('./db.js')
const app = express();

const {User} = require('./model/user.js')
const userRoutes = require('./routs/users.js')
const authRoutes = require('./routs/auth.js')
app.use(cors());
app.use(express.json())

app.use('/api/users',userRoutes)
app.use('/api/auth',authRoutes)
const auths = require('./middle/auth.js')
db()
app.get('/',(_req,res)=>{
    res.send("API is running....")

})
//jwt token verify
app.get('/api/me',auths,async(req,res)=>{
 const me = await User.findById(req.user.id).select('-passwordHash');
 if(!me) return res.status(404).send("user not found")
 
    res.send(me)
})

const port = process.env.PORT || 5000
app.listen(port,()=>console.log(`listening on port ${port}`))