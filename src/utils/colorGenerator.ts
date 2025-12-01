const mapColors = [
'#ffd7d0', // light pink
'#e0bab2', // soft rose
'#c19c95', // warm beige
'#a17f77', // muted mauve
'#82615a', // dusty brown
'#a2ffc4', // mint green
'#92eeb4', // pale green
'#81dea4', // light jade
'#71cd95', // soft green
'#60bc85', // medium mint
'#73cd96', // light emerald
'#56b47f', // green tea
'#399c69', // jungle green
'#1d8352', // deep green
'#006b3c', // forest green
'#fbff74', // neon yellow
'#dfe457', // lime yellow
'#c3ca3a', // olive yellow
'#ffac9e', // light coral
'#ffc1b7', // peachy pink
'#ffd5cf', // pale peach
'#e24a2e', // vivid red-orange
'#e95a3c', // tangerine
'#f06949', // coral
'#f87957', // salmon
'#ff8864', // light red-orange
'#ee45ec', // vivid pink
'#df34de', // magenta
'#d123d0', // hot pink
'#c211c3', // purple-pink
'#b400b5', // violet
'#ffa500', // orange
'#ffbc2f', // golden orange
'#ffd25d', // light gold

];

export const generateRandomColor = (): string => {
  const randomIndex = Math.floor(Math.random() * mapColors.length);
  return mapColors[randomIndex];
};
