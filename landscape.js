function landscape(seed) {
  const canvas = document.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const {sin,cos} = Math
  ctx.clearRect(0,0,2000,800)
  ctx.fillStyle='#f65b35'
  ctx.beginPath()
  ctx.arc(1360,240,146,0,Math.PI*2)
  ctx.fill()
  for(let layer=0;layer<4;layer++){
    const phase=random()*6
    const waves=Array.from({length:10},(_,i)=>[random()*6,2**i/180,42/1.75**i])
    for(let x=0;x<2000;x++){
      const ridge=310+layer*124+108*sin(x/390+phase)+waves.reduce((h,[p,f,a])=>h+a*cos(x*f+p),0)
      ctx.clearRect(x,Math.floor(ridge),1,800)
      ctx.fillStyle='#173e39'
      for(let y=ridge;y<800;y+=2){
        if(random()<(.16+layer*.21)*Math.exp((ridge-y)/480))
          ctx.fillRect(x,y,1,2)
      }
    }
  }
}
landscape(42)
