const mongoose = require('mongoose');
const URL = "mongodb+srv://farahamazonwork_db_user:9GK5KmrE6RRs6Ebd@cluster0.hci7u29.mongodb.net/student";

mongoose.connect(URL)
.then(() => console.log('Db connected'))
.catch((err) => console.log(err))


