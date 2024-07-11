const imageContext = import.meta.glob('../../assets/images/shopImages/*.png', { eager: true });

const images = Object.fromEntries(
  Object.entries(imageContext).map(([key, value]) => [
    key.split('/').pop()?.split('.')[0],
    (value as { default: string }).default
  ])
);

export default images;