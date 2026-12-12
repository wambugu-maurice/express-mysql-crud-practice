const express = require("express")
const db = require("./config/db")

const app = express()

app.use(express.json())

app.get("/test-route", async (req, res) => {
    try {
        const [result] = await db.query("SELECT * FROM students")

        res.status(200).json(result)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

app.post("/students", async(req,res)=>{
    try {
        const { fullName, email, course } = req.body
        const [result] = await db.query(
            "INSERT INTO students (fullName,email,course) VALUES(?,?,?)",
            [fullName,email,course]
        )
        res.status(201).json({
            message:"student registered",
            studentId: result.insertId
        })  
    } catch (error) {
        res.status(500).json({message: error.message})  
    }
})

app.get("/students", async(req,res)=>{
    try {
        const[result] = await db.query("SELECT * FROM students")
        res.status(200).json(result)
        
    } catch (error) {
        res.status(500).json({message: error.message})     
    }
})

app.get('/students/:id',async(req,res)=>{
    try {
        const {id} = req.params

        const [result] = await db.query("SELECT * FROM students WHERE id = ?",[id])
        if(result.length === 0){
            return res.status(404).json({message: "student not found"})
        }
        res.status(200).json(result[0])  
    } catch (error) {
        res.status(500).json({message: error.message})
        
    }
})

app.put("/students/:id",async(req,res)=>{
    try {
        const { id } = req.params
        const { course } = req.body

        const [result] = await db.query("UPDATE students SET course = ? WHERE id = ?",[course,id])
        if(result.affectedRows === 0){
            return res.status(404).json({
                message:"student not found"
            })}
         res.status(200).json({
            message: "updated"
        })
    } catch (error) {
        res.status(500).json({message: error.message})
        
    }
})
app.listen(5000, () => {
    console.log("Server running on port 5000")
})