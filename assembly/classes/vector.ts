export default class Vector {
    public readonly dx: f64;
    public readonly dy: f64;

    constructor(dx: f64, dy: f64) {
        this.dx = dx;
        this.dy = dy;
    }

    scale(sx:f64): Vector {
        return new Vector(
            this.dx * sx,
            this.dy * sx
        );
    }

    rotateDeg(deg:f64): Vector {
        return this.rotateRad(deg * Math.PI/180);
    }

    rotateRad(rad:f64): Vector {
        return new Vector(
            this.dx * Math.cos(rad) - this.dy * Math.sin(rad),
            this.dx * Math.sin(rad) + this.dy * Math.cos(rad)
        );
    }

    length(): f64 {
        return Math.sqrt(
            this.dx * this.dx
            + this.dy * this.dy
        );
    }

    withLength(len: f64, sx: f64 = 1): Vector {
        const i = len / this.length() * sx;
        return new Vector(
            this.dx * i,
            this.dy * i
        );
    }
}