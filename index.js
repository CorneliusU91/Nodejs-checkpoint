const http = require('http');
const otpGenerator = require('otp-generator');

http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    const url = req.url;
    if (url === '/') {
        res.end('Hello, World!\n');
    } else if (url === '/about') {
        res.end('About Us\n');
    } else if (url === '/contact') {
        res.end('Contact Us\n');
    } else if (url === '/otp') {
        const otp = otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false, alphabets: false });
        res.end(`Your OTP is: ${otp}\n`);
    } else if (url === '/password') {
        const password = otpGenerator.generate(10, { upperCaseAlphabets: true, specialChars: true, alphabets: true, digits: true });
        res.end(`Your Password is: ${password}\n`);
    } else {
        res.end('404 Not Found\n');
    }

}).listen(3000, () => {
  console.log('Server is listening on port 3000');
});