"use client";
// #region agent log
try{const logData={location:'globe-client.tsx:1',message:'Module evaluation started',data:{hasWindow:typeof window!=='undefined',hasDocument:typeof document!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'};fetch('http://127.0.0.1:7246/ingest/264bff47-9df1-48c7-84c5-ceefc0f06a99',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(logData)}).catch(()=>{});}catch(e){}
// #endregion
import { useEffect, useRef, useState } from "react";
// #region agent log
try{const logData={location:'globe-client.tsx:react-import',message:'React imported',data:{hasUseEffect:typeof useEffect!=='undefined',hasUseState:typeof useState!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'};fetch('http://127.0.0.1:7246/ingest/264bff47-9df1-48c7-84c5-ceefc0f06a99',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(logData)}).catch(()=>{});}catch(e){}
// #endregion
import { Color, Scene, Fog, PerspectiveCamera, Vector3 } from "three";
import ThreeGlobe from "three-globe";
// #region agent log
try{const logData={location:'globe-client.tsx:before-r3f-import',message:'About to import @react-three/fiber',data:{hasThree:typeof Color!=='undefined',hasThreeGlobe:typeof ThreeGlobe!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'};fetch('http://127.0.0.1:7246/ingest/264bff47-9df1-48c7-84c5-ceefc0f06a99',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(logData)}).catch(()=>{});}catch(e){}
// #endregion
import { useThree, Canvas, extend, type ThreeElement } from "@react-three/fiber";
// #region agent log
try{const logData={location:'globe-client.tsx:after-r3f-import',message:'@react-three/fiber imported',data:{hasUseThree:typeof useThree!=='undefined',hasCanvas:typeof Canvas!=='undefined',hasExtend:typeof extend!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'};fetch('http://127.0.0.1:7246/ingest/264bff47-9df1-48c7-84c5-ceefc0f06a99',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(logData)}).catch(()=>{});}catch(e){}
// #endregion
import { OrbitControls } from "@react-three/drei";
import countries from "@/lib/globe.json";

declare module "@react-three/fiber" {
  interface ThreeElements {
    threeGlobe: ThreeElement<typeof ThreeGlobe>;
  }
}

// Lazy initialization of extend to avoid SSR issues
let isExtended = false;
const ensureExtended = () => {
  if (typeof window !== "undefined" && !isExtended) {
    try {
      extend({ ThreeGlobe });
      isExtended = true;
    } catch (e) {
      // Silently fail if React isn't ready yet - will retry on next render
    }
  }
};

const RING_PROPAGATION_SPEED = 3;
const aspect = 1.2;
const cameraZ = 300;

type Position = {
  order: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  arcAlt: number;
  color: string;
};

export type GlobeConfig = {
  pointSize?: number;
  globeColor?: string;
  showAtmosphere?: boolean;
  atmosphereColor?: string;
  atmosphereAltitude?: number;
  emissive?: string;
  emissiveIntensity?: number;
  shininess?: number;
  polygonColor?: string;
  ambientLight?: string;
  directionalLeftLight?: string;
  directionalTopLight?: string;
  pointLight?: string;
  arcTime?: number;
  arcLength?: number;
  rings?: number;
  maxRings?: number;
  initialPosition?: {
    lat: number;
    lng: number;
  };
  autoRotate?: boolean;
  autoRotateSpeed?: number;
};

interface WorldProps {
  globeConfig: GlobeConfig;
  data: Position[];
}

let numbersOfRings = [0];

export function Globe({ globeConfig, data }: WorldProps) {
  // Ensure ThreeGlobe is extended before using it (must be before JSX)
  ensureExtended();
  
  const [globeData, setGlobeData] = useState<
    | {
        size: number;
        order: number;
        color: (t: number) => string;
        lat: number;
        lng: number;
      }[]
    | null
  >(null);

  const globeRef = useRef<ThreeGlobe | null>(null);

  const defaultProps = {
    pointSize: 1,
    atmosphereColor: "#ffffff",
    showAtmosphere: true,
    atmosphereAltitude: 0.1,
    polygonColor: "rgba(255,255,255,0.7)",
    globeColor: "#1d072e",
    emissive: "#000000",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    arcTime: 2000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    ...globeConfig,
  };

  useEffect(() => {
    if (globeRef.current) {
      _buildData();
      _buildMaterial();
    }
  }, [globeRef.current]);

  const _buildMaterial = () => {
    if (!globeRef.current) return;

    const globeMaterial = globeRef.current.globeMaterial() as unknown as {
      color: Color;
      emissive: Color;
      emissiveIntensity: number;
      shininess: number;
    };
    globeMaterial.color = new Color(globeConfig.globeColor);
    globeMaterial.emissive = new Color(globeConfig.emissive);
    globeMaterial.emissiveIntensity = globeConfig.emissiveIntensity || 0.1;
    globeMaterial.shininess = globeConfig.shininess || 0.9;
  };

  const _buildData = () => {
    const arcs = data;
    let points: { size: number; order: number; color: (t: number) => string; lat: number; lng: number }[] = [];
    for (let i = 0; i < arcs.length; i++) {
      const arc = arcs[i];
      const startLat = Number(arc.startLat);
      const startLng = Number(arc.startLng);
      const endLat = Number(arc.endLat);
      const endLng = Number(arc.endLng);
      if (
        !Number.isFinite(startLat) ||
        !Number.isFinite(startLng) ||
        !Number.isFinite(endLat) ||
        !Number.isFinite(endLng)
      ) {
        continue;
      }
      const rgb = hexToRgb(arc.color) as { r: number; g: number; b: number };
      points.push({
        size: defaultProps.pointSize,
        order: arc.order,
        color: (t: number) => `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${1 - t})`,
        lat: startLat,
        lng: startLng,
      });
      points.push({
        size: defaultProps.pointSize,
        order: arc.order,
        color: (t: number) => `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${1 - t})`,
        lat: endLat,
        lng: endLng,
      });
    }

    // remove duplicates for same lat and lng
    const filteredPoints = points.filter(
      (v, i, a) =>
        a.findIndex((v2) =>
          ["lat", "lng"].every(
            (k) => v2[k as "lat" | "lng"] === v[k as "lat" | "lng"]
          )
        ) === i
    );

    setGlobeData(filteredPoints);
  };

  useEffect(() => {
    if (!globeRef.current || !globeData) return;
    const globe = globeRef.current;

    // Recursively ensure all coordinate numbers are finite and in valid range (prevents BufferGeometry NaN)
    function allCoordsValid(coords: unknown): boolean {
      if (coords == null) return false;
      if (Array.isArray(coords)) {
        if (coords.length === 0) return false;
        const first = coords[0];
        if (typeof first === "number") {
          return coords.every(
            (n) => typeof n === "number" && Number.isFinite(n) && n >= -1e4 && n <= 1e4
          );
        }
        return coords.every((c) => allCoordsValid(c));
      }
      return false;
    }

    try {
      // Clear any previous geometry first so we never leave invalid data attached
      globe.hexPolygonsData([]);
      globe.pointsData([]);
      globe.arcsData([]);
      globe.ringsData([]);

      const validFeatures =
        countries?.features?.filter((f: { geometry?: { coordinates?: unknown } }) => {
          const coords = f?.geometry?.coordinates;
          if (coords == null) return false;
          if (!allCoordsValid(coords)) return false;
          const flat = Array.isArray(coords) ? coords.flat(Infinity) : [coords];
          const nums = flat.filter((x): x is number => typeof x === "number");
          return nums.length >= 4 && nums.every((n) => Number.isFinite(n));
        }) ?? [];

      if (validFeatures.length > 0) {
        globe
          .hexPolygonsData(validFeatures)
          .hexPolygonResolution(3)
          .hexPolygonMargin(0.7)
          .showAtmosphere(defaultProps.showAtmosphere)
          .atmosphereColor(defaultProps.atmosphereColor)
          .atmosphereAltitude(defaultProps.atmosphereAltitude)
          .hexPolygonColor(() => defaultProps.polygonColor);
      }
      startAnimation();
    } catch (_) {
      globe.hexPolygonsData([]);
      globe.pointsData([]);
      globe.arcsData([]);
      globe.ringsData([]);
    }
  }, [globeData]);

  const startAnimation = () => {
    if (!globeRef.current || !globeData) return;

    const clampLat = (n: number) => (Number.isFinite(n) ? Math.max(-90, Math.min(90, n)) : 0);
    const clampLng = (n: number) => (Number.isFinite(n) ? Math.max(-180, Math.min(180, n)) : 0);

    const validData = data.filter((d) => {
      const startLat = Number(d.startLat);
      const startLng = Number(d.startLng);
      const endLat = Number(d.endLat);
      const endLng = Number(d.endLng);
      return (
        Number.isFinite(startLat) &&
        Number.isFinite(startLng) &&
        Number.isFinite(endLat) &&
        Number.isFinite(endLng)
      );
    });

    if (validData.length === 0) return;

    globeRef.current
      .arcsData(validData)
      .arcStartLat((d) => clampLat(Number((d as { startLat: number }).startLat)))
      .arcStartLng((d) => clampLng(Number((d as { startLng: number }).startLng)))
      .arcEndLat((d) => clampLat(Number((d as { endLat: number }).endLat)))
      .arcEndLng((d) => clampLng(Number((d as { endLng: number }).endLng)))
      .arcColor((e: any) => (e as { color: string }).color || "#ffffff")
      .arcAltitude((e) => {
        const val = Number((e as { arcAlt: number }).arcAlt);
        return isNaN(val) ? 0.1 : Math.max(0, val);
      })
      .arcStroke((e) => {
        return [0.32, 0.28, 0.3][Math.round(Math.random() * 2)];
      })
      .arcDashLength(defaultProps.arcLength)
      .arcDashInitialGap((e) => {
        const val = Number((e as { order: number }).order);
        return isNaN(val) ? 0 : val;
      })
      .arcDashGap(15)
      .arcDashAnimateTime((e) => defaultProps.arcTime);

    const safePoints = globeData.filter(
      (p) =>
        Number.isFinite(p.lat) &&
        Number.isFinite(p.lng) &&
        p.lat >= -90 &&
        p.lat <= 90 &&
        p.lng >= -180 &&
        p.lng <= 180
    );
    globeRef.current
      .pointsData(safePoints)
      .pointColor((e) => (e as { color: string }).color || "#ffffff")
      .pointsMerge(true)
      .pointAltitude(0.0)
      .pointRadius(2);

    globeRef.current
      .ringsData([])
      .ringColor((e: any) => (t: any) => e.color(t))
      .ringMaxRadius(defaultProps.maxRings)
      .ringPropagationSpeed(RING_PROPAGATION_SPEED)
      .ringRepeatPeriod(
        (defaultProps.arcTime * defaultProps.arcLength) / defaultProps.rings
      );
  };

  useEffect(() => {
    if (!globeRef.current || !globeData) return;

    const interval = setInterval(() => {
      if (!globeRef.current || !globeData) return;
      numbersOfRings = genRandomNumbers(
        0,
        data.length,
        Math.floor((data.length * 4) / 5)
      );

      globeRef.current.ringsData(
        globeData.filter((d, i) => numbersOfRings.includes(i))
      );
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, [globeRef.current, globeData]);

  return (
    <>
      <threeGlobe ref={globeRef} />
    </>
  );
}

export function WebGLRendererConfig() {
  const { gl, size } = useThree();

  useEffect(() => {
    gl.setPixelRatio(window.devicePixelRatio);
    gl.setSize(size.width, size.height);
    gl.setClearColor(0xffaaff, 0);
  }, []);

  return null;
}

export function World(props: WorldProps) {
  // Ensure ThreeGlobe is extended before rendering (must be synchronous)
  ensureExtended();
  
  // Don't render if we're not on client side
  if (typeof window === "undefined") {
    return null;
  }
  
  const { globeConfig } = props;
  const scene = new Scene();
  scene.fog = new Fog(0xffffff, 400, 2000);
  
  return (
    <Canvas scene={scene} camera={new PerspectiveCamera(50, aspect, 180, 1800)}>
      <WebGLRendererConfig />
      <ambientLight color={globeConfig.ambientLight} intensity={0.6} />
      <directionalLight
        color={globeConfig.directionalLeftLight}
        position={new Vector3(-400, 100, 400)}
      />
      <directionalLight
        color={globeConfig.directionalTopLight}
        position={new Vector3(-200, 500, 200)}
      />
      <pointLight
        color={globeConfig.pointLight}
        position={new Vector3(-200, 500, 200)}
        intensity={0.8}
      />
      <Globe {...props} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minDistance={cameraZ}
        maxDistance={cameraZ}
        autoRotateSpeed={1}
        autoRotate={true}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI - Math.PI / 3}
      />
    </Canvas>
  );
}

export function hexToRgb(hex: string) {
  var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, function (m, r, g, b) {
    return r + r + g + g + b + b;
  });

  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function genRandomNumbers(min: number, max: number, count: number) {
  const arr = [];
  while (arr.length < count) {
    const r = Math.floor(Math.random() * (max - min)) + min;
    if (arr.indexOf(r) === -1) arr.push(r);
  }

  return arr;
}
