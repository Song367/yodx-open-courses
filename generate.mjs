// Original demonstration sounds. No recordings, third-party media, cookies or keys.
import {createHash} from "node:crypto"
import {mkdirSync,readFileSync,writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const check=process.argv.includes("--check")
const scope=JSON.parse(readFileSync("plugin.json")).contributes.source.scope
if(!check)mkdirSync("courses/audio",{recursive:true})
function save(path,value){
 const data=Buffer.isBuffer(value)?value:Buffer.from(JSON.stringify(value,null,2)+"\n")
 if(check)assert(readFileSync(path).equals(data),"Regenerate "+path)
 else writeFileSync(path,data)
}
function sound(parts){
 const rate=16000,n=rate*parts.length,b=Buffer.alloc(44+2*n)
 b.write("RIFF");b.writeUInt32LE(b.length-8,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16)
 b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(2*rate,28)
 b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write("data",36);b.writeUInt32LE(2*n,40)
 for(let i=0;i<n;i++){
  const t=i%rate/rate
  const [hz,amp]=parts[Math.floor(i/rate)]
  const envelope=Math.min(1,t*30,(1-t)*12)
  b.writeInt16LE(Math.round(8500*amp*envelope*Math.sin(2*Math.PI*hz*t)),44+i*2)
 }
 return b
}
function lesson(slug,name,lesson,parts){
 const b=sound(parts),path="audio/"+slug+".wav"
 save("courses/"+path,b)
 const item={slug,name,permalink:scope+slug+".json",lesson,sample:{src:scope+path,digest:createHash("sha256").update(b).digest("hex")}}
 save("courses/"+slug+".json",item)
 return item
}
const pitch=lesson("pitch","听见音高 · 两个音的距离","播放示例。第一个声音是每秒振动 330 次的正弦波，第二个是每秒 660 次。频率翻倍，我们听到的音高升高了一个八度。最后回到第一个音，听听它和开头是否相同。",[[330,0.72],[660,0.72],[330,0.72]])
const level=lesson("level","强弱变化 · 同一个音","听三个连续的音。音高保持不变，中间的声音更强。示例只改变振幅，三个声音的频率都保持在 440 Hz。",[[440,0.26],[440,0.85],[440,0.26]])
const page={catalog:{lessons:[pitch],next:scope+"page-2.json"}}
save("courses/page-1.json",page)
save("courses/page-2.json",{catalog:{lessons:[pitch,level],next:null}})
save("fixture.json",{page})
console.log(check?"Verified audio, hashes, lessons and both pages.":"Generated two lessons.")
