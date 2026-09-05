const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")
const accountAuth = require("./routes/account")

dotenv.config();

const app = express();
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