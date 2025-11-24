import Vector from "./vector";

export default class Point{
    
    public readonly x: f64;
    public readonly y: f64;

    constructor(x:f64, y:f64){
        this.x = x;
        this.y = y;
    }

   public to(point: Point, scale: f64 = 1.0): Vector {
        const dx = point.x - this.x;
        const dy = point.y - this.y;
        return new Vector(dx * scale, dy * scale);
    }

    public towards(point: Point, factor: f64 = 0.5): Point {
        const dx = point.x - this.x;
        const dy = point.y - this.y;
        return new Point(
            this.x + dx * factor,
            this.y + dy * factor
        );
    }

    public translate(vec: Vector, scale: f64 = 1.0): Point {
        return new Point(
            this.x + vec.dx * scale,
            this.y + vec.dy * scale
        );
    }

}