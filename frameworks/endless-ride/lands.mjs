// The lands of an endless world. Change them, add to them, throw them out: the rules only need these few things.
// at: [how warm it likes to be 0..1, how wet 0..1, how tall its hills are]. gentle lands are where a ride may begin. cold ones are snow.
// ground: low and high, path, water, sky: above, at the edge, the sun. near: what grows there, by the names your own pictures use.
const L=(id,title,at,ground,path,water,sky,near,more={})=>({id,title,at,ground,path,water,sky,near,small:near,from:['somebody'],to:['somebody else'],usual:['The way is long. The tea is warm.'],...more});
export const WORLDS=[
 L('meadow','The meadow',[.52,.48,8],['#7f9a38','#c1b04a'],'#c58f55','#4f9fb8',['#6a9ccb','#ffe0a8','#fff0cc'],['Tree','Bush'],{gentle:true}),
 L('lakes','The lakes',[.5,.78,5],['#5f9a58','#9ab45a'],'#c2a071','#3f9fc0',['#5fa8c8','#ffe8c0','#fff0d0'],['Birch','Bush'],{gentle:true}),
 L('desert','The dry land',[.86,.12,12],['#d8b46a','#e8c88a'],'#f0d8a0','#4aa0a8',['#4a98c8','#ffd8a0','#ffe8b0'],['Cactus','Rock']),
 L('jungle','The deep green',[.84,.8,10],['#2f7a4a','#5a9a4a'],'#a88050','#2f8a8a',['#5fb0c0','#d8f0c0','#fff0c0'],['Palm','Bush']),
 L('snow','The white pass',[.12,.6,20],['#e4eef6','#ffffff'],'#c4d4e4','#5a9ac8',['#3a5a9a','#dfeaf8','#f0f6ff'],['Pine','Rock'],{cold:true}),
 L('moor','The dark moor',[.24,.22,13],['#4a5a6a','#6a6a7a'],'#8a8a96','#2a4a6a',['#1a2450','#5a5a8e','#c8d0ff'],['Stone','Pine'],{night:1})];
