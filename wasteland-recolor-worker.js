var WS_LITTLE_ENDIAN=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;
self.onmessage=function(e){
 var m=e.data,d=new Uint8ClampedArray(m.buffer),lut=m.lut,t=performance.now();
 if(WS_LITTLE_ENDIAN){
  var p=new Uint32Array(m.buffer);
  for(var i=0,n=p.length;i<n;i++){
   var v=p[i],r=v&255,g=(v>>>8)&255,b=(v>>>16)&255;
   if(b-r>=28&&b>=g)continue;
   var y=((r*77+g*150+b*29)>>8)*3;
   p[i]=(v&0xff000000)|(lut[y+2]<<16)|(lut[y+1]<<8)|lut[y];
  }
 }else{
  for(var i=0,n=d.length;i<n;i+=4){
   var r=d[i],g=d[i+1],b=d[i+2];
   if(b-r>=28&&b>=g)continue;
   var y=((r*77+g*150+b*29)>>8)*3;
   d[i]=lut[y];d[i+1]=lut[y+1];d[i+2]=lut[y+2];
  }
 }
 self.postMessage({id:m.id,buffer:d.buffer,elapsed:performance.now()-t},[d.buffer]);
};
