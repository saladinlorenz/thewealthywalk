(function () {
  const audio = document.querySelector('[data-audio-demo]');
  if (!audio) return;
  const sampleRate = 8000;
  const duration = 5.2;
  const samples = Math.floor(sampleRate * duration);
  const buffer = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(buffer);
  const write = (offset, value) => Array.from(value).forEach((char, index) => view.setUint8(offset + index, char.charCodeAt(0)));
  write(0, 'RIFF');
  view.setUint32(4, 36 + samples * 2, true);
  write(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, 'data');
  view.setUint32(40, samples * 2, true);
  for (let i = 0; i < samples; i += 1) {
    const seconds = i / sampleRate;
    const first = seconds >= 0.15 && seconds < 0.65;
    const second = seconds >= 3.35 && seconds < 3.85;
    const tone = first ? 440 : second ? 660 : 0;
    const envelope = tone ? Math.min(1, Math.min(seconds % 0.5, 0.5 - (seconds % 0.5)) * 16) : 0;
    const value = tone ? Math.sin(2 * Math.PI * tone * seconds) * envelope * 0.28 : 0;
    view.setInt16(44 + i * 2, value * 32767, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  audio.src = 'data:audio/wav;base64,' + btoa(binary);
}());
