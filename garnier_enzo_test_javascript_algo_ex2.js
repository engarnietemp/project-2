function F21(A) {

    // 0 is never used
    let seen = new Array(10).fill(false);

    for (let i = 0; i < 9; i++) {
        let num = A[i];

        if (num < 1 || num > 9) {
            return false;
        }
        
        if (seen[num]) {
            // The number is a dupe
            return false;
        }
        seen[num] = true;
    }
    // All digits are present, A is valid
    return true;
}