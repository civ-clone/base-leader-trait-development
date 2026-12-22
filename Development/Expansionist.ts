import Development from '../Development';
import Leader from '@civ-clone/core-civilization/Leader';
import { DevelopmentScale } from '@civ-clone/core-civilization/LeaderScale';
import TraitPlace from '@civ-clone/core-civilization/TraitPlace';
import { instance as traitPlaceRegistryInstance } from '@civ-clone/core-civilization/TraitPlaceRegistry';

export class Expansionist extends Development {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 1);
  }
}

// Where a leader with it stands, for whatever asks `leaderPlace`.
traitPlaceRegistryInstance.register(
  new TraitPlace(Expansionist, DevelopmentScale, 1)
);

export default Expansionist;
