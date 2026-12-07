import { clerkClient } from "@clerk/nextjs/server"

// Check if the logged-in user is an Admin
const authAdmin = async (userId)=>{
    try{
        if(!userId) return false
        const client = await clerkClient()
        const user = await client.users.getUser(userId)
        
        return process.env.ADMIN_EMAILS.split(',').includes(user.primaryEmailAddress?.emailAddress)

    } catch(error){
        console.log(error)
        return false
    }
}

export default authAdmin