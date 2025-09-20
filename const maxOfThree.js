const maxOfThree = function(a, b, c)
 {
    let max = a;
    if (b > max) 
{
        max = b;
    }
    if (c > max)
 {
        max = c;
    }
    return max;
};


console.log(maxOfThree(5, 12, 9)); 