const express = require('express');
// Thư viện mã hóa gốc của Node.js giúp kích hoạt các lỗi Cryptography mà bản Community quét được
const crypto = require('crypto'); 
const app = express(); // 1. SECURITY HOTSPOT: Không tắt X-Powered-By (Fingerprinting)

// 2. HIGH RISK HOTSPOT: Lộ thông tin mật khẩu cứng (Hardcoded Credentials)
const DB_USER = "sa_admin";
const DB_PASS = "PassWord_Manually_Put_Here_123";

// 3. HIGH RISK HOTSPOT: Lộ Private Key hoặc AWS Token cứng trong code
const AWS_SECRET_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE";

app.get('/login', (req, res) => {
    // 4. SECURITY HOTSPOT: Cho phép CORS nhận mọi nguồn (*) - Mở toang cửa cho CSRF
    res.setHeader("Access-Control-Allow-Origin", "*");
    
    let userPassword = req.query.password || "";

    // 5. CRITICAL VULNERABILITY: Sử dụng thuật toán băm yếu MD5 (Weak Cryptographic Algorithm)
    // Bản Community quét cực nhạy hàm băm MD5/SHA1 dùng cho dữ liệu nhạy cảm
    let md5Hash = crypto.createHash('md5').update(userPassword).digest('hex');

    // 6. CRITICAL VULNERABILITY: Sử dụng thuật toán mã hóa lỗi thời Cipher DES
    // DES hiện tại đã bị cấm dùng vì quá yếu, SonarQube sẽ đánh lỗi Blocker/Critical
    let cipher = crypto.createCipher('des', 'my_secret_key'); 

    // 7. SECURITY HOTSPOT: Tạo số ngẫu nhiên không an toàn bằng Math.random() 
    // (SonarQube yêu cầu phải dùng crypto.getRandomValues cho bảo mật)
    let sessionToken = Math.random() * 100000;

    // 8. CRITICAL VULNERABILITY: Lỗ hổng DOS / RegExp Injection
    // Nhận Regex trực tiếp từ user truyền lên mà không kiểm duyệt
    let userRegex = new RegExp(req.query.pattern); 

    // 9. BUG/RISK: Khối catch trống (Empty Catch Block) làm nuốt chửng lỗi hệ thống, gây khó debug bảo mật
    try {
        let data = JSON.parse(req.query.data);
    } catch (error) {
        // Bỏ trống hoàn toàn, không log lỗi
    }

    // 10. CRITICAL VULNERABILITY: Reflected XSS (Nối chuỗi HTML trực tiếp)
    res.send("<h1>Welcome</h1><p>Result: " + req.query.name + "</p>");
});

// 11. SECURITY HOTSPOT: Chạy ứng dụng trên cổng mặc định dễ đoán hoặc dùng HTTP không bảo mật
app.listen(3000, () => {
    console.log("Insecure server standard port 3000");
});