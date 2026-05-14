import { Duration } from "./Duration.js";
/**
 * This class handle a single race time for a given particicpant and sport type
 */
class RaceResult {
     /**
   * Creates a new RaceResult instance.
   * @param {string} participantId - The ID of the participant.
   * @param {string} sport - The sport type.
   * @param {Duration} duration - The race duration.
   */
     constructor(participantId, sport, duration) {
     this._participantId = participantId;
     this._sport = sport;
     this._duration = duration;
     }

     /**
   * Gets the participant ID.
   * @returns {string} The participant ID.
   */
     getParticipantId() {
          return this._participantId;
     }

     /**
   * Gets the sport type.
   * @returns {string} The sport type.
   */
     getSport() {
          return this._sport;
     }

     /**
   * Gets the race duration.
   * @returns {Duration} The race duration.
   */
     getDuration() {
          return this._duration;
     }

     /**
   * Converts the RaceResult to a plain JSON object.
   * @returns {Object} Plain object representation.
   */
     toJSON() {
          return {
               participantId: this._participantId,
               sport: this._sport,
               seconds: this._duration.getSeconds()
          };
     }

     /**
   * Creates a RaceResult from a plain JSON object.
   * @param {Object} obj - The plain object.
   * @returns {RaceResult} A new RaceResult instance.
   */
     static fromJSON(obj) {
          return new RaceResult(
          obj.participantId,
          obj.sport,
          new Duration(obj.seconds)
          );
     }
}

export { RaceResult };