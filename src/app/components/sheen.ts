// The bubble outline's color, shared by every bubble (shader code). Same as the site's first bubble cursor:
// light gray all the way round, with one faint tint that turns slowly and drifts between pink, lilac and blue.
export const SHEEN = `vec3 sheen(float a,float t){ // a: angle round the edge, t: time
  float deg=mod(degrees(a)-t*12.,360.),k=deg<80.||deg>220.?0.:1.-abs(deg-150.)/70.,hue=mod(270.+70.*sin(t*.6),360.)/60.;
  vec3 c=.84+.0608*(clamp(abs(mod(hue+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.)*2.-1.); // hsl(hue, 38%, 84%)
  return mix(vec3(.886),c,k); // #e2e2e2
}`;
