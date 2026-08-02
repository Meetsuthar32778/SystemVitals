const express = require("express");
const supabase = require("./config/supabase");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
	res.json({"message":"API is working"});

});

app.get("/user",async (req,res)=>{
	const {data , error} = await supabase.from("users").select("*");
	if (error){
		res.status(500).json(error);
	}
	else{
		res.json(data);
	}
});

app.listen(PORT, ()=>{
	console.log("server is running on port",PORT);
});
