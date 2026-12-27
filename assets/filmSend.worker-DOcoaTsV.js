(function(){let[e,t,n]=[.2126,.7152,.0722],[r,i]=[219/255,224/255],a=[{few:!1,k:[e*r,t*r,n*r,16/255]},{few:!0,k:[...[-e,-t,1-n].map(e=>e*i/(2*(1-n))),128/255]},{few:!0,k:[...[1-e,-t,-n].map(t=>t*i/(2*(1-e))),128/255]}];function o(e,t){let n=new OffscreenCanvas(e/4,t).getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,preserveDrawingBuffer:!0}),r=n.createProgram();for(let[e,t]of[[n.VERTEX_SHADER,`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`],[n.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform sampler2D picture;
uniform vec4 k;
uniform bool few;
out vec4 four;
vec3 at(ivec2 p) { return texelFetch(picture, p, 0).rgb; }
float of(ivec2 p) {
  vec3 c = few ? (at(p * 2) + at(p * 2 + ivec2(1, 0)) + at(p * 2 + ivec2(0, 1)) + at(p * 2 + 1)) / 4.0 : at(p);
  return dot(c, k.rgb) + k.a;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) * ivec2(4, 1);
  four = vec4(of(p), of(p + ivec2(1, 0)), of(p + ivec2(2, 0)), of(p + ivec2(3, 0)));
}`]]){let i=n.createShader(e);n.shaderSource(i,t),n.compileShader(i),n.attachShader(r,i)}if(n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(n.getProgramInfoLog(r)??``);n.useProgram(r);let[i,o]=[`k`,`few`].map(e=>n.getUniformLocation(r,e));n.bindTexture(n.TEXTURE_2D,n.createTexture());for(let e of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,e,n.NEAREST);for(let e of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T])n.texParameteri(n.TEXTURE_2D,e,n.CLAMP_TO_EDGE);return r=>{n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r),r.close();let s=new Uint8Array(e*t*3/2),c=0;for(let r of a){let[a,l]=r.few?[e/8,t/2]:[e/4,t];n.viewport(0,0,a,l),n.uniform4fv(i,r.k),n.uniform1i(o,+!!r.few),n.drawArrays(n.TRIANGLES,0,3),n.readPixels(0,0,a,l,n.RGBA,n.UNSIGNED_BYTE,s,c),c+=4*a*l}if(n.isContextLost())throw Error(`context lost`);return s}}async function s(e,t){try{let n=await fetch(e,{method:`PUT`,body:t});return n.ok?{}:{why:(await n.json().catch(()=>null))?.detail??null}}catch{return{why:null}}}let c=null,l=Promise.resolve();self.onmessage=({data:{url:e,picture:t}})=>{c??=o(t.width,t.height);let n=c(t);l=l.then(async()=>self.postMessage(await s(e,n)))}})();