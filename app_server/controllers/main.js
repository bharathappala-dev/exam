/* GET homepage */
const index = (req, res) => {
res.render('index', { title:'Troll Book',heading:'23eg107d04 - A.Bharath'});
};
module.exports = {
index
};