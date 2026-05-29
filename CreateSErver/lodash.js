var _ = require('lodash')

let data = ["Leela", "2", "5", "7", "2", "5", "leela"];
let filter = _.union(data);
console.log(filter);