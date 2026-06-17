const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const VALID_SECRET = "affiliate123";

app.get('/api/quotex', (req, res) => {
    const { secret, lname, iblafp, license_key, flag, demo_balance, profile_photo, starting_position } = req.query;

    if (secret !== VALID_SECRET) {
        return res.status(401).json({
            status: 'error',
            message: 'Invalid secret key'
        });
    }

    console.log('📊 New User Data:', {
        name: lname,
        balance: iblafp,
        license: license_key,
        flag: flag,
        demo_balance: demo_balance,
        profile_photo: profile_photo,
        starting_position: starting_position,
        timestamp: new Date().toISOString()
    });

    res.json({
        status: 'success',
        message: 'Data received successfully',
        data: {
            name: lname,
            balance: iblafp,
            license_key: license_key,
            flag: flag,
            demo_balance: demo_balance,
            profile_photo: profile_photo,
            starting_position: starting_position,
            timestamp: new Date().toISOString()
        }
    });
});

app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
