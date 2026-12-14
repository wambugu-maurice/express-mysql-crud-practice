
function validateStudentBody(req,res,next){
    const {name,email,course}=req.body || {};
    if( typeof name !== "string" || 
        typeof email !== "string" ||
        typeof course !== "string" || 
        !name.trim() || 
        !course.trim() || 
        !email.trim()
    ){
        return res.status(400).json({
            message: "All fields are required and must be non-empty strings"
        })
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanCourse = course.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(cleanEmail)){
        return res.status(400).json({
            message: "invalid email"
        })}

        req.studentData = {
        name: cleanName,
        email: cleanEmail,
        course: cleanCourse
    }

        next()

}

module.exports = validateStudentBody