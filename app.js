const express = require('express');
const { exec } = require('child_process');
const crypto = require('crypto');

const app = express();

app.get('/ping', (req, res) => {

```
const host = req.query.host;

// command injection vulnerability
exec("ping -c 1 " + host, (err, stdout) => {

    if(err){
        return res.send("Error");
    }

    res.send(stdout);
});
```

});

app.get('/hash', (req, res) => {

```
const data = req.query.data;

// weak cryptography
const hash = crypto
    .createHash('md5')
    .update(data)
    .digest('hex');

res.send(hash);
```

});

app.listen(3000, () => {
console.log("Stealth Risk App running");
});
