import fs from 'fs'

const logger =(req,res,next)=>{
    const log=`${req.method} ${req.originalUrl} ${newDate().toISOString}\n`
    fs.appendFileSync('logs.txt',log)
    next()
}
export default logger