// Props for FeedButton
interface Props {
  onClick: () => void; // Function to handle click event
  children: string; // Button label
}

// FeedButton component
const FeedButton = ({ onClick, children }: Props) => {
  return (
    <button
      type="button"
      className="btn btn-success"
      onClick={onClick}
      style={{ height: '50px' }} // Set button height
    >
      {children} {/* Display button label */}
    </button>
  );
};

export default FeedButton;
