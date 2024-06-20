// PetImage is a functional component that displays an image of a pet.
// It takes a single prop, imageURL, which is the URL of the image to display.

interface Props {
  imageURL: string;
}

const PetImage = ({ imageURL }: Props) => {
  return (
    <img
      src={imageURL}
      className="rounded mx-auto d-block"
      alt="Your Pet"
      style={{ height: '200px', width: '200px' }}></img>
  );
};

export default PetImage;
