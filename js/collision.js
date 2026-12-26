R.deaths=w=>{const dead=new Map(),live=w.snakes.filter(s=>s.alive);for(const s of live){const h=s.seg[0];if(h.x<8||h.y<8||h.x>w.size-8||h.y>w.size-8){dead.set(s,null);continue}
if(s.age<1.5)continue;for(const o of live){if(o===s||o.age<1.5)continue;if(o.seg.some(p=>(p.x-h.x)**2+(p.y-h.y)**2<400)){dead.set(s,o);break}}}return dead};
