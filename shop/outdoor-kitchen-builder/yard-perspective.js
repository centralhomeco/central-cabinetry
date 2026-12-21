'use strict';
window.yardPerspective=function(uv,width,depth,cx,cy,fallbackF) {
 if(uv.length!==4||width<=0||depth<=0)return null;
 const edge=(a,b,c)=>(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);
 const crosses=uv.map((p,i)=>edge(p,uv[(i+1)%4],uv[(i+2)%4]));
 if(Math.min(...crosses.map(Math.abs))<20||!(crosses.every(x=>x>0)||crosses.every(x=>x<0)))return null;
 const w=width/2000,d=depth/2000,world=[[-w,d],[w,d],[w,-d],[-w,-d]];
 const mat=world.flatMap(([x,z],i)=>{const[u,v]=uv[i];return [[x,z,1,0,0,0,-x*u,-z*u,u],[0,0,0,x,z,1,-x*v,-z*v,v]]});
 for(let j=0;j<8;j++){let k=j;for(let i=j+1;i<8;i++)if(Math.abs(mat[i][j])>Math.abs(mat[k][j]))k=i;if(Math.abs(mat[k][j])<1e-8)return null;
   [mat[j],mat[k]]=[mat[k],mat[j]];const q=mat[j][j];mat[j]=mat[j].map(x=>x/q);
   for(let i=0;i<8;i++)if(i!==j){const c=mat[i][j];mat[i]=mat[i].map((x,h)=>x-c*mat[j][h]);}}
 const [a,b,c,e,g,h,k,l]=mat.map(r=>r[8]), X=[a-cx*k,e-cy*k,k],Z=[b-cx*l,g-cy*l,l];
 if(world.some(([x,z])=>1+k*x+l*z<.08))return null;
 const ss=-(X[0]*Z[0]+X[1]*Z[1])/(X[2]*Z[2]);
 const eq=(Z[0]*Z[0]+Z[1]*Z[1]-X[0]*X[0]-X[1]*X[1])/(X[2]*X[2]-Z[2]*Z[2]);
 const valid=x=>Number.isFinite(x)&&x>fallbackF*fallbackF*.21&&x<fallbackF*fallbackF*6;
 const f=Math.sqrt(valid(ss)?ss:valid(eq)?eq:fallbackF*fallbackF);
 const A=[X[0]/f,X[1]/f,k],B=[Z[0]/f,Z[1]/f,l], cross=[B[1]*A[2]-B[2]*A[1],B[2]*A[0]-B[0]*A[2],B[0]*A[1]-B[1]*A[0]], cn=Math.hypot(...cross);
 if(cn<1e-8)return null;
 const scale=(Math.hypot(...A)+Math.hypot(...B))/2/cn;
 let Y=cross.map(v=>v*scale);
 if(Y[1]*f+(cy-h)*Y[2]>0)Y=Y.map(v=>-v);
 const v=[Y[0]*f+cx*Y[2],Y[1]*f+cy*Y[2],Y[2]];
 return {approx:!valid(ss)&&!valid(eq),project(x,y,z){
   x/=1000;y/=1000;z/=1000;
   const q=1+k*x+l*z+v[2]*y,n=Math.max(q,.015);
   return [(c+a*x+b*z+v[0]*y)/n,(h+e*x+g*z+v[1]*y)/n,q];
 }};
};
