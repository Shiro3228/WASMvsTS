import LineString from "../classes/lineString";
import Point from "../classes/point";

export default interface ISymbol {
    /**
     * normalize
     */

    normalize(points: Point[]): LineString[];
}