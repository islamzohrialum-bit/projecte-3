const COMBAT = require("./combat.js");
const MENUS = require("./menus.js");
const CREATION = require("./createObject.js");
const FILES = require("./files.js");
const EXTRA = require("./extra.js");

module.exports = {
    ...COMBAT,
    ...MENUS,
    ...CREATION,
    ...FILES,
    ...EXTRA
};