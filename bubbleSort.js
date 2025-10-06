

nums = [5,3,4,1,2]

function bubble(nums){

    for(let i = 0; i< nums.length-1; i++){
        for(let j = 0; j < nums.length-i-1; j++){
            if(nums[j] > nums[j+1]){
                let temp = nums[j]
                nums[j] = nums[j+1]
                nums[j+1] = temp
        }

        }

    
    }

}

console.log(nums)
bubble(nums)
console.log(nums)