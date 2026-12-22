// low-level WebGL2: programs, passes
const W=1920,H=1080;
const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;document.body.append(cv);
const gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:false});
gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
const HEAD=`#version 300 es
precision highp float;precision highp int;
uniform vec3 uCam,uX,uY,uZ;uniform float uF,uT;uniform vec2 uRes;
`;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){const L=gl.getShaderInfoLog(o);throw new Error(L+'\n'+s.split('\n').map((x,i)=>(i+1)+' '+x).slice(0,400).join('\n').slice(0,200));}return o;}
function prog(vs,fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'aA');gl.bindAttribLocation(p,1,'aB');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);const nm=a.name.replace('[0]','');u[nm]={l:gl.getUniformLocation(p,a.name),t:a.type,n:a.size};}return{p,u};}
function setU(P,o){for(const k in o){const u=P.u[k];if(!u||o[k]===undefined)continue;const v=o[k];switch(u.t){
case gl.FLOAT:u.n>1?gl.uniform1fv(u.l,v):gl.uniform1f(u.l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u.l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u.l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u.l,v);break;case gl.SAMPLER_3D:gl.uniform1i(u.l,v);break;case gl.INT:gl.uniform1i(u.l,v);break;case gl.SAMPLER_2D:gl.uniform1i(u.l,v);break;case gl.FLOAT_MAT3:gl.uniformMatrix3fv(u.l,false,v);break;default:throw new Error('utype '+k);}}}
const FSV=`#version 300 es
in vec4 aA;out vec2 vUv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vUv=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const vaoE=gl.createVertexArray();
function full(P,o){gl.useProgram(P.p);setU(P,o);gl.bindVertexArray(vaoE);gl.drawArrays(gl.TRIANGLES,0,3);}
function buf(arr){const v=gl.createVertexArray();gl.bindVertexArray(v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,32,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,16);return{v,n:arr.length/8};}
function pts(P,B,o,n){gl.useProgram(P.p);setU(P,o);gl.bindVertexArray(B.v);gl.drawArrays(gl.POINTS,0,n||B.n);}
function tex(w,h,fmt,lin=true){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const F=fmt==='f'?[gl.RGBA16F,gl.HALF_FLOAT]:[gl.RGBA8,gl.UNSIGNED_BYTE];gl.texImage2D(gl.TEXTURE_2D,0,F[0],w,h,0,gl.RGBA,F[1],null);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,lin?gl.LINEAR:gl.NEAREST);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);return t;}
function rt(w,h){const t=tex(w,h,'f');const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h};}
function into(r){gl.bindFramebuffer(gl.FRAMEBUFFER,r?r.f:null);gl.viewport(0,0,r?r.w:1920,r?r.h:1080);}
function bindT(i,t){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);}
const loadImg=src=>new Promise((r,e)=>{const i=new Image();i.onload=()=>r(i);i.onerror=e;i.src=src;});
