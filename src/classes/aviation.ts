import ISymbol from "../interfaces/iSymbol";
import LineString from "./lineString";
import Point from "./point";
import Vector from "./vector";

export default class Aviation implements ISymbol{

    public normalize(points: Point[]): LineString[] {
        if(points.length < 2) return [];

        const point1 = points[0];
        const point2 = points[1];
        const center = point1.towards(point2, 0.5);
        
        const result = this.getArrowBody(points);
        result.push(this.getArrowEnd(point1, point1.to(center, 0.66)));

        return result;
    }

    private getArrowEnd(point: Point, vec: Vector): LineString{
        return new LineString([
            point.translate(vec.rotateDeg(15), 0.3),
            point,
            point.translate(vec.rotateDeg(-15), 0.3)
        ]);
    }

    private getArrowBody(points: Point[]): LineString[] {

        const result: LineString[] = [];

        for(let i = 0; i < points.length-1; i++){
            const point1 = points[i];
            const point2 = points[i+1];
            const center = point1.towards(point2, 0.5);
        
            const widthVector = center.to(point1, 0.5);
            const heightVector = center.to(point1, 0.5).rotateDeg(90).scale(0.4);
        
            result.push(new LineString([
                center.translate(widthVector).translate(heightVector),
                center.translate(widthVector).translate(heightVector, -1),
                center.translate(widthVector, -1).translate(heightVector),
                center.translate(widthVector, -1).translate(heightVector, -1),
                center.translate(widthVector).translate(heightVector),
            ]));

            result.push(new LineString([
                point1,
                center.translate(widthVector)
            ]));
        
            
            result.push(new LineString([
                point2,
                center.translate(widthVector, -1)
            ]));
        }

        return result;
    }
}