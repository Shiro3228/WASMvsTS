import { Feature, Map, View } from "ol";
import TileLayer from "ol/layer/Tile";
import { OSM } from "ol/source";
import './style.css';
import { getSymbol as getSymbolWASM } from "./build/release";
import { getSymbol as getSymbolTS } from "./src/index";
import VectorLayer from "ol/layer/Vector";
import { LineString, MultiLineString } from "ol/geom";
import VectorSource from "ol/source/Vector";
import Style from "ol/style/Style";
import Stroke from "ol/style/Stroke";

const map = new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM()
    }),
  ],
  view: new View({
    center: [0, 0],
    zoom: 2
  }),
});

const featureOverlay = new VectorLayer({
  source: new VectorSource(),
  map: map,
  style: new Style({
    stroke: new Stroke({
       color: "rgb(0,0,0)",
       width: 5,
     }),
  }),
});

const transformToFeature = (ls: number[][]) => {
  return new Feature({
    geometry: new MultiLineString(ls.map(e => 
      new LineString(e, "XY")
    ))
  });
}

const getLineStringCoordFromFunc = (fn: (e: number[]) => number[][]) => {
  return aviationPoint
    // transform to LineString coords using function
    .map(e => fn(e))
}

const aviationPoint: number[][] = [];
for(let i = 0; i < 10000; i++){
  aviationPoint.push([0, 1000*i, -100000, 1000*i]);
}

console.time("WASM");
for(let i = 0; i < aviationPoint.length; i++){
  getSymbolWASM("140601", aviationPoint[i]);
}
console.timeEnd("WASM");

console.time("TS");
for(let i = 0; i < aviationPoint.length; i++){
  getSymbolTS("140601", aviationPoint[i]);
}
console.timeEnd("TS");

// Should be same features
// featureOverlay.getSource()?.addFeatures(
//   getLineStringCoordFromFunc(e => getSymbolWASM("140601", e))
//   .map(transformToFeature)
// );

// featureOverlay.getSource()?.addFeatures(
//   getLineStringCoordFromFunc(e => getSymbolTS("140601", e))
//   .map(transformToFeature)
// );
