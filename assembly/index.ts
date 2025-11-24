import Point from "./classes/point";
import Aviation from "./classes/aviation";

const SUPPORTED_IDS = new Set<string>();
SUPPORTED_IDS.add("140601");

export function getSymbol(id: string, coords: f64[]): f64[][] {
  if (!SUPPORTED_IDS.has(id)) return [];
  if ((coords.length & 1) !== 0) return [];
  
  const pointCount = coords.length >> 1;
  const points: Point[] = new Array<Point>(pointCount);
  
  for (let i = 0, j = 0; i < pointCount; i++, j += 2) {
    points[i] = new Point(coords[j], coords[j + 1]);
  }

  const sym = new Aviation();
  const normalized = sym.normalize(points);
  
  const result: f64[][] = new Array<f64[]>(normalized.length);
  
  for (let i = 0; i < normalized.length; i++) {
    const lineString = normalized[i];
    const linePoints = lineString.points;
    const flatCoords = new Array<f64>(linePoints.length * 2);
    
    for (let j = 0, k = 0; j < linePoints.length; j++) {
      const point = linePoints[j];
      flatCoords[k++] = point.x;
      flatCoords[k++] = point.y;
    }
    
    result[i] = flatCoords;
  }
  
  return result;
}