interface Props {
  imageURL: string;
}

const PetImage = ({ imageURL }: Props) => {
  return (
    <div className="pet-image-container">
      <img src={imageURL} alt="Pet" className="pet-image" />
    </div>
  );
};

export default PetImage;
