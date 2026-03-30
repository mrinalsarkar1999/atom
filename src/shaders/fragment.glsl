precision highp float;

uniform sampler3D densityTex;
varying vec3 vPos;

void main() {
  vec3 uv = vPos * 0.5 + 0.5;
  float d = texture(densityTex, uv).r;

  gl_FragColor = vec4(vec3(d * 2.0), 1.0);
}