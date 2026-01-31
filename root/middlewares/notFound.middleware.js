const notFound=(req,res)=>{
    res.stauts(404).json({ message: "this request is not found"})

}

export default notFound