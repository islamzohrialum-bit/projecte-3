const COMBAT = require("./combat.js");
const MENUS = require("./menus.js");
const CREATION = require("./createObject.js");

module.exports = {
    ...COMBAT,
    ...MENUS,
    ...CREATION
};