import React, { useMemo } from "react";
import * as THREE from "three";
import vertexShader from "../shaders/vertex.glsl";
import fragmentShader from "../shaders/fragment.glsl";

export default function Volume({ data, size }) {
  const texture = new THREE.Data3DTexture(
    new Float32Array(data),
    size,
    size,
    size,
  );

  texture.format = THREE.RedFormat;
  texture.type = THREE.FloatType;

  // 🔥 CRITICAL FIX
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;

  // ❗ DO NOT use internalFormat (can break in some browsers)

  texture.needsUpdate = true;

  return (
    <mesh>
      <boxGeometry args={[5, 5, 5]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          densityTex: { value: texture },
        }}
        transparent
        depthWrite={false}
        side={THREE.BackSide}
      />
    </mesh>
  );
}
