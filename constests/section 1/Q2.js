
let arr = [10,25,8,99,67]
for(let i =0;i<=5;i++)
{
    for(let j = 0;j<=5;j++)
    {
        if(arr[j]>arr[j+1])
        {
            let temp = arr[j]
            arr[j] = arr[j+1]
            arr[j+1] = temp
        }
    }
}
console.log(arr[3])