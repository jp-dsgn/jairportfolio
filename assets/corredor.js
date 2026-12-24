// Corredor de datacenter desenhado em WebGL. window.CORREDOR controla a câmera.
(function () {
  const cv = document.getElementById('corredor');
  const C = window.CORREDOR = { z: 0, x: 0, yaw: 0, luz: 1, visivel: true };
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) { cv.remove(); return; }
  const fs = `precision highp float;
uniform vec2 R; uniform float T,Z,X,Y,L;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float teto(float z){float f=abs(fract(z/3.)-.5);return smoothstep(.34,.05,f);}
float parede(float z,float y,float d,float lado){
  float w=1.05,id=floor(z/w),u=fract(z/w);
  float aa=d*.0035+.004;
  float porta=smoothstep(.03,.03+aa*2.,u)*smoothstep(.97,.97-aa*2.,u);
  float n=16.,v=(y+1.)*n*.5,k=floor(v),fv=fract(v),far=clamp(d*.085,0.,1.);
  float tom=.35+.65*h(vec2(id*3.1+lado,k));
  float fr=mix(smoothstep(.0,.14,fv)*smoothstep(1.,.86,fv),.72,far);
  float grade=mix(.7+.3*step(.5,fract(u*46.)),.85,clamp(d*.4,0.,1.));
  float lum=teto(z)*.8+.2;
  float alto=mix(.35,1.,smoothstep(-1.,1.,y));
  float c=porta*tom*fr*grade*lum*alto*.36;
  float col=floor(u*22.),fu=fract(u*22.);
  float r=h(vec2(id*7.+col+lado*13.,k));
  float pisca=.55+.45*step(.4,fract(T*(.25+r*.9)+r*9.));
  float led=step(.80,r)*step(2.,col)*step(col,8.)*smoothstep(.36,.16,length(vec2(fu-.5,(fv-.5)*2.7)));
  c+=porta*mix(led*pisca,.035,far)*1.15;
  return c;
}
float cena(vec3 o,vec3 r,out float d,out float chao){
  chao=0.;
  float tx=(r.x>0.?1.5-o.x:-1.5-o.x)/r.x, ty=(r.y>0.?1.25-o.y:-1.-o.y)/r.y;
  if(tx<ty){d=tx;vec3 p=o+r*d;return parede(p.z,p.y/1.12,d,step(0.,p.x))*exp(-d*.075);}
  d=ty;vec3 p=o+r*d;
  if(r.y>0.){float f=abs(fract(p.z/3.)-.5);
    float e=d*.006+.01;
    float l=smoothstep(.16+e,.16-e,f)*smoothstep(.34+e,.34-e,abs(p.x));
    return (l*1.5+.035+.12*teto(p.z)*smoothstep(1.4,.2,abs(p.x)))*exp(-d*.07);}
  chao=1.;
  vec2 g=abs(fract(p.xz/.75)-.5);float ln=smoothstep(.49-d*.004,.5,max(g.x,g.y))*exp(-d*.25);
  return (.05+.10*teto(p.z)*smoothstep(1.6,0.,abs(p.x))-.03*ln)*exp(-d*.06);
}
void main(){
  vec2 u=(gl_FragCoord.xy*2.-R)/R.y;
  vec3 r=normalize(vec3(u*.72,1.));
  float s=sin(Y),c=cos(Y);r.xz=vec2(c*r.x+s*r.z,c*r.z-s*r.x);
  vec3 o=vec3(X,.02,Z);float d,ch;
  float v=cena(o,r,d,ch);
  if(ch>.5){vec3 p=o+r*d;vec3 q=vec3(r.x,-r.y,r.z);float d2,c2;
    q.x+=(h(floor(gl_FragCoord.xy))-.5)*.03;
    v+=cena(p+vec3(0.,.001,0.),q,d2,c2)*(.16+.5*pow(1.-abs(r.y),5.))*exp(-d*.05);}
  v+=.05*(1.-exp(-d*.05));
  v*=L*(1.-.28*dot(u*.6,u*.6));
  v=v/(1.+v*.35);
  v+=(h(gl_FragCoord.xy+fract(T)*91.)-.5)*.022;
  gl_FragColor=vec4(vec3(1.,.992,.975)*max(v,0.)+vec3(.030),1.);
}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { cv.remove(); return; }
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a');
  gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = {}; 'RTZXYL'.split('').forEach(k => U[k] = gl.getUniformLocation(p, k));
  const mede = () => {
    const k = Math.min(devicePixelRatio || 1, 1.5, 1500 / innerWidth);
    cv.width = Math.max(2, innerWidth * k | 0); cv.height = Math.max(2, innerHeight * k | 0);
    gl.viewport(0, 0, cv.width, cv.height);
  };
  addEventListener('resize', mede); mede();
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const s = { z: 0, x: 0, yaw: 0, luz: 0 };
  let ult = 0;
  C.quadro = t => {
    if (!C.visivel || t - ult < 30) return;
    ult = t;
    for (const k in s) s[k] += (C[k] - s[k]) * (calmo.matches ? 1 : .09);
    const seg = calmo.matches ? 1 : t / 1000;
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, seg % 600);
    gl.uniform1f(U.Z, s.z + (calmo.matches ? 0 : Math.sin(seg * .1) * .8));
    gl.uniform1f(U.X, s.x); gl.uniform1f(U.Y, s.yaw); gl.uniform1f(U.L, s.luz);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
})();
