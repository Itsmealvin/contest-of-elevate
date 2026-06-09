let roles = {
    admin: ["read","write"],
    user:  ["read"],
    staff:["write"]   
}
let checkRole="admin"
let action="write"
if(roles[checkRole] = action)
{
    console.log(true)
}
else{
    console.log(false)
}
