import Vector from "./vector";

export default class Point{
    
    public readonly x: number;
    public readonly y: number;

    constructor(x:number, y:number){
        this.x = x;
        this.y = y;
    }

    public to(point: Point, sx: number = 1): Vector {
        return new Vector(
            (point.x - this.x) * sx, 
            (point.y - this.y) * sx
        );
    }

    public towards(point: Point, sx: number = 1): Point {
        return new Point(
            this.x + (point.x - this.x) * sx,
            this.y + (point.y - this.y) * sx
        );
    }

    public translate(vec: Vector, sx: number = 1): Point {
        return new Point(
            this.x + vec.dx * sx,
            this.y + vec.dy * sx,
        )
    }

}