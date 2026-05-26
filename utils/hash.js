const bcrypt = require("bcryptjs");

async function hashPassword () {
    const hashed = await bcrypt.hash("FT9", 10);

    console.log(hashed);
}

hashPassword();