const speciesImageMap: { [key: string]: string } = {
  Aisha: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2cDRryYjBtHucO-krFCCD9aoNo-iyiaPMGw&s',
  Shoyru: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAjO5IyBXIzWO64D2uB7-ojpcdkm5f05qu3w&s',
  Kacheek: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKZNGSnTLmfct91uTtZyEZ0W18pM7XZvaph5OxcEjVoHyo_dx0VmZrK_iesPkUif3KKXM&usqp=CAU',
  Kougra: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTolnvL21MGRxZNe8x_XX1TR3-5k8kmB3eaHg&s',
  JubJub: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjCb-OysbKTHu3Kx3RQoJT94EaYbwO_hHHAQ&s',
  Eyrie: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnyrhzrelHFkIBBwqkWIUeVFnTFvhA8GUNEA&s',
};

export const getPetImage = (species: string): string => {
  return speciesImageMap[species] || 'default-image-url-here';
};