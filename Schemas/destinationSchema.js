
const mongoose = require('mongoose');

let destinationSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "NAME IS MANDATORY"]
    },
    city: {
        type: String,
        required: [true, "CITY IS MANDATORY"]
    },
    state: {
        type: String,
        required: [true, "STATE IS MANDATORY"]
    },
    country: {
        type: String,
        required: [true, "COUNTRY IS MANDATORY"]
    },
    image1: {
        type: String,
        required: [true, "IMAGE 1 IS MANDATORY"]
    },
    image2: {
        type: String,
        required: [true, "IMAGE 2 IS MANDATORY"]
    },
    image3: {
        type: String,
        required: [true, "IMAGE 3 IS MANDATORY"]
    },
    category: {
        type: String,
        enum: ["Nature", "Adventure", "Culture", "History"],
        required: [true, "CATEGORY IS MANDATORY"]
    },
    experience1: {
        type: String,
        required: [true, "EXPERIENCE 1 IS MANDATORY"]
    },
    experience2: {
        type: String,
        required: [true, "EXPERIENCE 2 IS MANDATORY"]
    },
    experience3: {
        type: String,
        required: [true, "EXPERIENCE 3 IS MANDATORY"]
    },
    description: {
        type: String,
        required: [true, "DESCRIPTION IS MANDATORY"]
    },
    hiddenFactor: {
        type: String,
        required: [true, "HIDDEN FACTOR IS MANDATORY"]
    },
    bestTimeToVisit: {
        type: String,
        required: [true, "BEST TIME TO VISIT IS MANDATORY"]
    },
    duration: {
        type: String,
        default: "1 day"
    },
    budgetPerDay: {
        type: Number,
        required: [true, "BUDGET PER DAY IS MANDATORY"],
        min: [0, "BUDGET CANNOT BE NEGATIVE"]
    },
    facility1: {
        type: String,
        required: [true, "FACILITY 1 IS MANDATORY"]
    },
    facility2: {
        type: String,
        required: [true, "FACILITY 2 IS MANDATORY"]
    },
    facility3: {
        type: String,
        required: [true, "FACILITY 3 IS MANDATORY"]
    },
    fieldNote1: {
        type: String,
        required: [true, "FIELD NOTE 1 IS MANDATORY"]
    },
    fieldNote2: {
        type: String,
        required: [true, "FIELD NOTE 2 IS MANDATORY"]
    },
    accessInformation: {
        type: String,
        required: [true, "ACCESS INFORMATION IS MANDATORY"]
    }
}, { timestamps: true });

let destinationModel = mongoose.model("destinations", destinationSchema);

module.exports = destinationModel;
