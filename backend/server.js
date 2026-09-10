const dotenv = require("dotenv")
dotenv.config();

const express = require("express")
const cors = require("cors")
const accountAuth = require("./routes/account")


const app = express();
app.set('etag', false); 
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.json({ message : " API is working"});
});

app.use("/account",accountAuth);

app.listen(PORT,()=>{
    console.log("Server is running on PORT:",{PORT});
});