const mongoose = require('mongoose');

const Schema = mongoose.Schema;


const country = new Schema({
    Country: String,
    cityData:[{}]

},);


module.exports = mongoose.model('Country', country);