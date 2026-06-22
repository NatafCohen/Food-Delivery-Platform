// security/passwordSecurity.js

// functions that Provides simple scrambling logic
export const scramblePassword = (password) => {
    if (!password) return '';
    // Reverse the password string
    const reversed = password.split('').reverse().join('');
    // Encode reversed password to base64
    const scrambled = Buffer.from(reversed).toString('base64');
    
    return `scrambled_${scrambled}`;
};

// function for verification 
export const verifyPassword = (firstPassword, secondPassword) => {
    // Compare scrambled version of input with stored value
    const scrambledInput = scramblePassword(firstPassword);
    return scrambledInput === secondPassword;
};