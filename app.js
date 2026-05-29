const express = require('express');
const crypto = require('crypto'); // Thư viện mã hóa gốc để kích hoạt lỗi Cryptography
const app = express(); // 1. SECURITY HOTSPOT: Không tắt X-Powered-By (Fingerprinting)

// =========================================================================
// HÀNG LOẠT LỖI HIGH RISK: HARDCODED CREDENTIALS (MẬT KHẨU VIẾT CỨNG)
// SonarQube sẽ quét từ khóa như 'password', 'passwd', 'secret', 'token', 'key'
// =========================================================================
const ADMIN_PASSWORD = "SuperSecretPassword2026_DoNotShare"; // 2. Hardcoded Admin Pass
const db_password = "root_mysql_local_password_999";        // 3. Hardcoded DB Pass
const api_key = "AIzaSyA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6";    // 4. Hardcoded API Key
const jwt_secret = "my_awesome_jwt_secret_token_key_123";    // 5. Hardcoded JWT Secret
const FTP_PASSWD = "ftp_user_password_backup_server";       // 6. Hardcoded FTP Pass

app.get('/login', (req, res) => {
    // 7. SECURITY HOTSPOT: Cho phép CORS nhận mọi nguồn (*) - Nguy cơ CSRF
    res.setHeader("Access-Control-Allow-Origin", "*");
    
    let userPassword = req.query.password || "";

    // 8. CRITICAL VULNERABILITY: Sử dụng thuật toán băm yếu MD5 để xử lý mật khẩu
    let md5Hash = crypto.createHash('md5').update(userPassword).digest('hex');

    // 9. CRITICAL VULNERABILITY: Sử dụng thuật toán mã hóa đã bị lỗi thời và bẻ gãy (DES)
    let cipher = crypto.createCipher('des', 'my_crypto_key_here'); 

    // 10. SECURITY HOTSPOT: Tạo số ngẫu nhiên không an toàn bằng Math.random()
    let sessionToken = Math.random() * 100000;

    // 11. CRITICAL VULNERABILITY: Lỗ hổng RegExp Injection (Chấp nhận Regex trực tiếp từ user)
    let userRegex = new RegExp(req.query.pattern); 

    // 12. BUG/RISK: Khối catch trống (Empty Catch Block) nuốt chửng lỗi hệ thống
    try {
        let data = JSON.parse(req.query.data);
    } catch (error) {
        // Bỏ trống hoàn toàn, che giấu lỗi bảo mật
    }

    // 13. CRITICAL VULNERABILITY: Reflected XSS (Nối chuỗi HTML hiển thị trực tiếp đầu vào)
    res.send("<h1>Welcome</h1><p>Result: " + req.query.name + "</p>");
});

// 14. SECURITY HOTSPOT: Chạy ứng dụng trên cổng mặc định dễ đoán
app.listen(3000, () => {
    console.log("Danger zone server running on port 3000");
});