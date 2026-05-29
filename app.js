const express = require('express');
const crypto = require('crypto'); // Thư viện mã hóa mã nguồn sẵn của Node.js
const app = express();

// 1. HIGH RISK HOTSPOT: Hardcoded Credential (Mật khẩu admin viết thẳng)
const ADMIN_PASSWORD = "SuperSecretPassword2026"; 

app.get('/', (req, res) => {
    const userInput = req.query.name || "";
    
    // 2. CRITICAL VULNERABILITY: Remote Code Execution (RCE) qua hàm eval()
    // Kẻ tấn công có thể truyền ?name=require('child_process').exec('rm -rf /') để phá hủy hệ thống
    try {
        if (userInput) {
            eval("console.log('User logged: ' + " + userInput + ");");
        }
    } catch (e) {
        // 3. CODE SMELL / SECURITY RISK: Ghi log lỗi trực tiếp hệ thống ra ngoài
        console.log(e.message);
    }

    // 4. HIGH RISK VULNERABILITY: Sử dụng thuật toán mã hóa lỗi thời, đã bị bẻ gãy (MD5 / DES)
    // SonarQube sẽ đánh dấu mức Critical/Blocker vì MD5 không còn an toàn để băm mật khẩu
    const weakHash = crypto.createHash('md5').update(userInput).digest('hex');

    res.send("Generated tracking ID (Weak Hash): " + weakHash);
});

app.listen(3000, () => {
    console.log("Danger zone server running on port 3000");
});