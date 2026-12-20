const mongoose = require('mongoose');

const Schema = mongoose.Schema;


const Activity = new Schema({
    activitytype: String,
    information: String,
    userId: { type: Schema.Types.ObjectId, ref: 'User' }
},{ timestamps: true });


module.exports = mongoose.model('activity', Activity);