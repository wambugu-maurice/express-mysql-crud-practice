const express = require("express")
const db = require("./config/db")

const app = express()

app.use(express.json())

app.post("/students",async(req,res)=>{
    try {
        const { name,email,course } = req.body;
         if (typeof name !== "string" || 
            typeof email !== "string" ||
            typeof course !== "string" ||
            !name.trim() || !email.trim() || !course.trim()) 
            {return res.status(400).json({
                message: "All fields are required and must be non-empty strings" })}

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanCourse = course.trim()

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailPattern.test(cleanEmail)){
            return res.status(400).json({
                message:"Invalid email"
            })
        }

        const[result] = await db.query("INSERT INTO students(name,email,course) VALUES (?,?,?)",
                                [cleanName,cleanEmail,cleanCourse])
        res.status(201).json({
            message: "student added",
            studentId: result.insertId
        })
    } catch (error) {
        res.status(500).json({message: error.message})
        
    }})

app.get("/students",async(req,res)=>{
    try {
        const[result] = await db.query("SELECT * FROM students")
        res.status(200).json(result)
        
    } catch (error) {
        res.status(500).json({message: error.message})
        
    }
})

app.get("/students/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const [result] = await db.query("SELECT * FROM students WHERE id = ?",[id])

        if(result.length === 0){
           return res.status(404).json({
                message: "studendt doesnt exist"
            })}

            res.status(200).json(result[0])
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
})

app.put("/students/:id",async(req,res)=>{
    try {
        const {id}= req.params
        const{course}=req.body
        const[result] = await db.query("UPDATE students SET course = ? WHERE id = ?" ,[course,id])

        if(result.affectedRows === 0){
           return res.status(404).json({
                message : "student doesnt exist"
            })}

            res.status(200).json({
                message: "student upadted",
                studentId: result.insertId,
                row: result.affectedRows
            })
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

// delete a row by using id
app.delete("/students/:id",async(req,res)=>{
    try {
        // get id from url
        const{id}=req.params

        // sql query
        const[result]= await db.query("DELETE FROM students WHERE id = ?",[id])

        if(result.affectedRows === 0){
           return res.status(404).json({
                message: "student does not exist"
            })
        }

        res.status(200).json({
            message: "student deleted",
            row: result.affectedRows
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
})






app.listen(5000, () => {
    console.log("Server running on port 5000")
})