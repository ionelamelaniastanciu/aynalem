const path = require('path');

module.exports = {
    entry: './views/index.ejs',
    target: 'node',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'aynalem.js'
    },
    mode: 'production' 
};