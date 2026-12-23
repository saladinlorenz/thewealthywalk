const modes = ['image', 'text', 'audio'];
// Three independent practice items per modality. No hiring decisions or profile points.
const answers = {
  image: ['2','3','1'],
  text: ['dakar','cotonou','abidjan'],
  audio: ['3','1','4']
};

function grade(mode, body) {
  if (!modes.includes(mode)) return null;
  const entries = answers[mode].map((_, i) => body['item' + i]);
  if (entries.some(v => typeof v !== 'string' || !v.trim() || v.length > 50)) return null;
  return entries.filter((v, i) => v.trim().toLowerCase() === answers[mode][i]).length;
}

// Four seconds of mono PCM, with a gap between each sound event.
function clip(index) {
  const rate = 8000;
  const bytes = rate * 4 * 2;
  const wav = Buffer.alloc(44 + bytes);
  wav.write('RIFF');
  wav.writeUInt32LE(36 + bytes, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(bytes, 40);
  for (let i = 0; i < Number(answers.audio[index]); i++) {
    const start = [2400, 7600, 17600, 25600][i];
    for (let j = 0; j < 2400; j++) {
      const sample = 8500 * Math.sin(Math.PI * j / 2400) * Math.sin(2 * Math.PI * 520 * j / rate);
      wav.writeInt16LE(Math.round(sample), 44 + (start + j) * 2);
    }
  }
  return wav;
}
module.exports = { modes, grade, clip };
