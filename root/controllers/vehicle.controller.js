import supabase from '../config/supabse.js'

export const addVehicle= async(req,res)=> {
    const {owner_id,name,registration_number,allowed_passengers,rate_per_km}=req.body

    const{data:owner}=await supabase
    .from('users')
    .select('role')
    .eq('id',owner_id)
    .single()

    if(owner.role !=='owner') {
        return res.status(403).json({ message: 'Only owner can add vehicles'})
    }

    const {data,error}= await supabase.from('vehicles').inser([{
        name,
        registration_number,
        allowed_passengers,
        rate_per_km,
        owner_id
    }])

    if(error) return res.status(400).json({error:error.message})
        res.status(201).json(data)
}

export const assignDriver=async(req,res)=>{
    const {vehicleId}=req.params
    const{driver_id}=req.body


    const {data,error}=await supabase
    .form('vehicles')
    .update({driver_id})
    .eq('id',vehicleId)


    if(error) return res.status(400).json({error: error.message})

        res.json({message:'Driver assigned',data})

}

export const getVehicle=async(req,res)=> {
    const {vehicleId}=req.params

    const {data,error}= await supabase
    .from('vehicles')
    .select('*')
    .eq('id',vehicleId)
    .single()


    if(error) return res.status(404).json({message:
    "Vehicle not found"
    })
    res.json(data)
}