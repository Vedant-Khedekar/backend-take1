const n = require('lodash')

const item = [5,[4,[3,[2,[1]]]]]
const newItem = n.flattenDeep(item)
console.log(newItem)

