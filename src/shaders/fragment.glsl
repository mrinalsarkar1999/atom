precision highp float;

uniform sampler3D densityTex;

void main() {
  float d = texture(densityTex, vec3(0.5, 0.5, 0.5)).r;

  gl_FragColor = vec4(vec3(d * 50.0), 1.0);
}