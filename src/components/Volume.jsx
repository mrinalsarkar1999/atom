import React, { useMemo } from "react";
import * as THREE from "three";
import vertexShader from "../shaders/vertex.glsl";
import fragmentShader from "../shaders/fragment.glsl";

export default function Volume({ data, size }) {
  const texture = useMemo(() => {
    const tex = new THREE.Data3DTexture(
      new Float32Array(data),
      size,
      size,
      size,
    );

    tex.format = THREE.RedFormat;
    tex.type = THREE.FloatType;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.unpackAlignment = 1;
    tex.needsUpdate = true;

    return tex;
  }, [data, size]);

  return (
    <mesh>
      <boxGeometry args={[5, 5, 5]} />
      <shaderMaterial
        uniforms={{
          densityTex: { value: texture },
        }}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        side={THREE.BackSide}
      />
    </mesh>
  );
}
