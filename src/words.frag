uniform sampler2D atlas;
uniform float zoom;
varying vec2 coord;
varying vec4 ink;
varying float landed;
varying float grain;
varying vec2 local;

void main() {
  float mask = texture2D(atlas,coord).a;
  mask *= 1.-step(.497,abs(local.x-.5))*smoothstep(.85,1.,landed);
  float nearView = smoothstep(1.,6.,zoom);
  float glow = mix(.425,.033,nearView) * landed;
  float intensity = mix(1.,.51 + .81*grain,landed*(1.-nearView));
  float dots = smoothstep(.92,1.,grain) * pow(max(0.,1.-length((local-.5)*vec2(8.,1.7))),2.);
  float light = (glow + mask * mix(2.36,1.4,nearView) + 1.32*dots*(1.-nearView)*landed) * intensity;
  float alpha = ink.a * mix(mask,smoothstep(.90,1.,landed) + mask*(1.-smoothstep(.90,1.,landed)),landed);
  if (alpha < .028) discard;
  vec3 color = mix(ink.rgb, ink.rgb * light, smoothstep(.80,1.,landed));
  color += vec3(.13,.033,.048)*max(0.,light-1.25)*landed;
  color += vec3(.30,.24,.23)*nearView*mask*landed;
  gl_FragColor = vec4(color,alpha);
}
