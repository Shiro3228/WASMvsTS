import LineString from "./classes/lineString";
import Point from "./classes/point";
import Aviation from "./classes/Aviation";

export function getSymbol(id:string, coords: number[]): number[][] {
  if(coords.length % 2 === 1) return [];
  const points: Point[] = [];
  for(let i = 0; i < coords.length; i+=2){
    points.push(new Point(coords[i], coords[i+1]));
  }

  if(!["140601"].includes(id))
    return [];

  if(id === "140601"){
    const sym = new Aviation();
    const lsPoints: Point[][] = sym.normalize(points).map((e: LineString) => e.points);
    const lsNumbers = lsPoints.map((e: Point[]) => e.map((p: Point) => [p.x, p.y]).flat())
    return lsNumbers;
  }

  return [];
}
