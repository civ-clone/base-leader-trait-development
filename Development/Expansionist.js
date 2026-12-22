"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Expansionist = void 0;
const Development_1 = require("../Development");
const LeaderScale_1 = require("@civ-clone/core-civilization/LeaderScale");
const TraitPlace_1 = require("@civ-clone/core-civilization/TraitPlace");
const TraitPlaceRegistry_1 = require("@civ-clone/core-civilization/TraitPlaceRegistry");
class Expansionist extends Development_1.default {
    constructor(LeaderType) {
        super(LeaderType, 1);
    }
}
exports.Expansionist = Expansionist;
// Where a leader with it stands, for whatever asks `leaderPlace`.
TraitPlaceRegistry_1.instance.register(new TraitPlace_1.default(Expansionist, LeaderScale_1.DevelopmentScale, 1));
exports.default = Expansionist;
//# sourceMappingURL=Expansionist.js.map