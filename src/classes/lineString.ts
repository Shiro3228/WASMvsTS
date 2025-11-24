import Point from "./point"

export default class LineString {
    public readonly points: Array<Point>;
    
    constructor(points: Array<Point>){
        this.points = points;
    }
}