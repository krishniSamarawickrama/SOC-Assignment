const mongoose = require('mongoose');

const Schema = mongoose.Schema;


const SavedTrips = new Schema({
    cityName: String,
    cityImage: String,
    fromData : Date,
    toData : Date,
    description: String,
    userId: { type: Schema.Types.ObjectId, ref: 'User' }

},);


module.exports = mongoose.model('savedTrips', SavedTrips);