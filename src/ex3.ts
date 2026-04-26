function findLargest(arr: number[]): number | undefined {
    if(arr.length === 0) {
        return undefined;
    }
    let largest: number = arr[0]!;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i]! > largest) {
            largest = arr[i]!;
        }
    } 
    return largest; 
}

console.log(findLargest([3, 7, 2, 9, 1])); // Output: 9
console.log(findLargest([-5, -2, -10]));   // Output: -2
console.log(findLargest([]));              // Output: undefined
