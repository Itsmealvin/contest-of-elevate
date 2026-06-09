const users = [
    {user:"A",amount:100},
    {user:"B",amount:200},
    {user:"A",amount:50}
]
let out ={}
for(let i  = 0 ; i<=users.length;i++)
{
    let us = users[i].user
    let amt = users[i].amount
    if(out[us])
    {
        out[amt] += amt 
    }
    else
    {
        out[amt] = amt
    }
}
console.log(out)