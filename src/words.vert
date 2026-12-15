attribute vec3 openA, openB, openC, openD;
attribute vec3 budA, budB, budC, budD;
attribute vec3 tint, scatter, motion;
attribute vec4 rect;
uniform float time;
uniform float zoom, atlasAspect;
varying vec2 coord;
varying vec4 ink;
varying float landed;
varying float grain;
varying vec2 local;


void main() {
  float age = .05 + .95*time - motion.x;
  float arrive = smoothstep(0., .202, age);
  float unfurl = smoothstep(.49 + .084 * (1.-motion.z), .924 - .11 * motion.z, time);
  if (motion.z < 0.) unfurl = smoothstep(.38,.78,time);
  vec3 a = mix(budA,openA,unfurl);
  vec3 b = mix(budB,openB,unfurl);
  vec3 c = mix(budC,openC,unfurl);
  vec3 d = mix(budD,openD,unfurl);
  vec3 p = mix(mix(a,b,uv.x),mix(c,d,uv.x),uv.y);
  vec3 tangent = (modelViewMatrix * vec4(b-a + d-c,0.)).xyz;
  vec3 across = (modelViewMatrix * vec4(c-a + d-b,0.)).xyz;
  local = uv;
  float shear = dot(tangent.xy,across.xy) / max(dot(tangent.xy,tangent.xy),.00001);
  float skew = clamp(shear,-.23,.23)*smoothstep(1.5,7.,zoom);
  local.x = (uv.x-.5)*(1.065 + abs(skew)) + .5 + skew*(uv.y-.5);
  if (tangent.x < 0.) local.x = 1.-local.x;
  if ((tangent.x*across.y - tangent.y*across.x)*sign(tangent.x) < 0.) local.y = 1.-local.y;
  vec4 target = modelViewMatrix * vec4(p,1.);
  float t = 1. - arrive;
  float angle = age * 3.6;
  vec3 origin = scatter;
  origin.xz = mat2(cos(angle),sin(angle),-sin(angle),cos(angle)) * origin.xz;
  vec4 free = modelViewMatrix * vec4(origin,1.);
  float size = .029 + pow(motion.y,15.) * (.16 + .15*(1.-smoothstep(.03,.35,time)));
  free.xy += (uv-.5) * vec2(atlasAspect*rect.z/rect.w,1.) * size;
  gl_Position = projectionMatrix * mix(free,target,arrive);
  coord = rect.xy + rect.zw * mix(uv,local,smoothstep(.85,1.,arrive));
  float activeTime = smoothstep(-.048,0.,age);
  float alpha = activeTime * (.14 + .84 * pow(motion.y,3.)) * (1.-.67*smoothstep(.08,.42,time));
  alpha *= .33 + .67*smoothstep(-3.3,-1.3,free.x);
  vec3 bright = motion.z < 0. ? vec3(.49,1.,.84) : vec3(1.,.48,.73);
  ink = vec4(mix(bright,tint,arrive), mix(alpha,1.,arrive));
  landed = arrive;
  grain = motion.y;
}
